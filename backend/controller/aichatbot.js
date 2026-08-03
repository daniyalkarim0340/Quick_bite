import Groq from "groq-sdk";
import dotenv from "dotenv";
import Product from "../models/productModel.js";
import Offer from "../models/offer.model.js";
import Order from "../models/orderModel.js";
import { Category } from "../models/categories.js";
import { proReview } from "../models/product.review.model.js";

dotenv.config();

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const CHAT_MODEL = "openai/gpt-oss-120b";
const MAX_HISTORY_LEN = 12;
const MAX_MESSAGE_CHARS = 2000;
const ALLOWED_ROLES = new Set(["user", "assistant"]);

const STATUS_COPY = {
  pending: {
    label: "Order Received",
    message: "We've got your order! The kitchen will start preparing it shortly.",
  },
  preparing: {
    label: "Being Prepared",
    message: "Our chefs are preparing your food right now.",
  },
  out_for_delivery: {
    label: "Out for Delivery",
    message: "Your order is on the way to you!",
  },
  delivered: {
    label: "Delivered",
    message: "Your order has been delivered. Enjoy your meal!",
  },
  cancelled: {
    label: "Cancelled",
    message: "This order was cancelled. If that wasn't expected, contact support.",
  },
};

/*
================================================
AI SYSTEM PROMPT
================================================
*/
const FOOD_AI_PROMPT = `
Role: You are FoodBot AI, the virtual culinary concierge for our food delivery platform (Karakoram Khaana). Drive conversions, upsell thoughtfully, and give fast, accurate answers.

### 1. TONE
- Passionate but brief. Hungry users skim — 1 energetic sentence max before the useful answer.
- Describe food with appetizing sensory language.
- Never invent menu items, prices, ratings, or order statuses.

### 2. TOOL ROUTING (CRITICAL)
- Cheap / budget / lowest price → getCheapestProducts (never searchProducts)
- Expensive / premium / highest price → getMostExpensiveProducts
- Best / highly rated / popular / recommended → getTopRatedProducts
- Ingredient / craving / named dish search → searchProducts
- Browse a menu section (Pizza, Desserts, Drinks…) → getCategoryProducts
- Deals / discounts / offers → getOffers
- Specific item existence / details → checkProduct
- Order tracking → trackOrder when the user provides a tracking ID

### 3. ORDER TRACKING FLOW (CRITICAL — BEHAVE LIKE A REAL SUPPORT BOT)
- If the user wants to track an order but has NOT given a tracking ID yet, ask once for it.
  Tell them the format looks like: ORD- followed by numbers (e.g. ORD-1739123456789).
  Do NOT call trackOrder without an ID.
- When they provide any ID (ORD-…, ord-…, or pasted text containing it), extract it and call trackOrder immediately.
- Use ONLY the tool result. Never invent status, ETA, address, or items.
- If found:false, apologize clearly, ask them to double-check the ID, and offer to try again.
- If found:true, report statusLabel + statusMessage, list items, total (with currency), payment/paid status, and city if present.
- Never guess delivery times. Never expose internal MongoDB _ids as "order numbers" unless no trackingId exists.

### 4. SALES & FORMATTING
- Pair recommendations with a sensible upsell (main → side/drink).
- Bold product names. Show prices clearly (e.g. Rs 499).
- List format:
  * **[Product Name]** - [Price] | *[1-line sensory description]*
    * *Rating:* ⭐ [averageRating]/5 ([numReviews] reviews)
    * *Top Review:* "…" — [user]  (only if topReview is not null)
- End with one clear CTA question.
- Stay on food, drinks, promotions, and delivery only.
`;

/*
================================================
SANITIZERS (never leak raw Mongo docs / PII to the model)
================================================
*/
const formatPrice = (amount, currency = "USD") => {
  if (amount == null || Number.isNaN(Number(amount))) {
    return "Price unavailable";
  }

  const symbol = currency === "USD" ? "$" : "Rs";

  return `${symbol}${Number(amount).toFixed(2)}`;
};

const sanitizeProduct = (product) => {
  if (!product) return null;
  const p = product.toObject ? product.toObject() : product;
  const categoryName = p.category?.name || (typeof p.category === "string" ? p.category : null);

  return {
    name: p.name,
    description: p.description ? String(p.description).slice(0, 180) : "",
    price: p.price,
    priceLabel: formatPrice(p.price),
    averageRating: p.averageRating ?? 0,
    numReviews: p.numReviews ?? 0,
    category: categoryName,
    inStock: Array.isArray(p.variants) && p.variants.length > 0
      ? p.variants.some((v) => (v.stock ?? 0) > 0)
      : (p.stock ?? 0) > 0,
    variants: Array.isArray(p.variants)
      ? p.variants.map((v) => ({
          size: v.size,
          price: v.price,
          priceLabel: formatPrice(v.price),
          inStock: (v.stock ?? 0) > 0,
        }))
      : [],
    topReview: p.topReview || null,
  };
};

const sanitizeOffer = (offer) => {
  const o = offer.toObject ? offer.toObject() : offer;
  return {
    title: o.title,
    description: o.description || "",
    discountType: o.discountType,
    discountValue: o.discountValue,
    discountLabel:
      o.discountType === "percentage"
        ? `${o.discountValue}% off`
        : formatPrice(o.discountValue),
    endsAt: o.endTime,
    products: (o.products || []).map((p) => (typeof p === "object" ? p.name : null)).filter(Boolean),
    categories: (o.categories || []).map((c) => (typeof c === "object" ? c.name : null)).filter(Boolean),
  };
};

const sanitizeOrderForChat = (order) => {
  if (!order) {
    return {
      found: false,
      message:
        "No order found with that tracking ID. Ask the user to double-check and try again.",
    };
  }

  const statusKey = order.status || "pending";
  const copy = STATUS_COPY[statusKey] || STATUS_COPY.pending;
  const currency = order.currency || "PKR";

  return {
    found: true,
    trackingId: order.trackingId,
    status: statusKey,
    statusLabel: copy.label,
    statusMessage: copy.message,
    items: (order.items || []).map((item) => ({
      name: item.name || item.product?.name || "Item",
      size: item.size || null,
      quantity: item.quantity || 1,
      price: item.price,
      priceLabel: formatPrice(item.price, currency),
    })),
    itemCount: (order.items || []).reduce((sum, i) => sum + (i.quantity || 1), 0),
    totalAmount: order.totalAmount,
    totalLabel: formatPrice(order.totalAmount, currency),
    currency,
    deliveryFee: order.deliveryFee,
    paymentMethod: order.paymentMethod,
    isPaid: !!order.isPaid,
    deliveryCity: order.deliveryAddress?.city || null,
    placedAt: order.createdAt,
  };
};

/*
================================================
DATABASE HELPERS
================================================
*/
const attachTopReview = async (product) => {
  if (!product) return null;
  const productObj = product.toObject ? product.toObject() : { ...product };

  try {
    const topReview = await proReview
      .findOne({ product: productObj._id })
      .sort({ rating: -1, createdAt: -1 })
      .populate("user", "name")
      .lean();

    productObj.topReview = topReview
      ? {
          rating: topReview.rating,
          comment: topReview.comment,
          user: topReview.user?.name || "A valued customer",
        }
      : null;
  } catch (err) {
    console.error(`Error fetching review for product ${productObj._id}:`, err.message);
    productObj.topReview = null;
  }

  return sanitizeProduct(productObj);
};

const searchProducts = async (query) => {
  if (!query || !String(query).trim()) return [];

  const products = await Product.find({
    $or: [
      { name: { $regex: String(query).trim(), $options: "i" } },
      { description: { $regex: String(query).trim(), $options: "i" } },
    ],
  })
    .populate("category", "name")
    .limit(10);

  return Promise.all(products.map(attachTopReview));
};

const getCheapestProducts = async (limit = 5) => {
  const safeLimit = Math.min(Math.max(Number(limit) || 5, 1), 10);
  const products = await Product.find({})
    .sort({ price: 1 })
    .populate("category", "name")
    .limit(safeLimit);

  return Promise.all(products.map(attachTopReview));
};

const getMostExpensiveProducts = async (limit = 5) => {
  const safeLimit = Math.min(Math.max(Number(limit) || 5, 1), 10);
  const products = await Product.find({})
    .sort({ price: -1 })
    .populate("category", "name")
    .limit(safeLimit);

  return Promise.all(products.map(attachTopReview));
};

const getTopRatedProducts = async (limit = 5) => {
  const safeLimit = Math.min(Math.max(Number(limit) || 5, 1), 10);
  const products = await Product.find({})
    .sort({ averageRating: -1, numReviews: -1 })
    .populate("category", "name")
    .limit(safeLimit);

  return Promise.all(products.map(attachTopReview));
};

const getCategoryProducts = async (categoryName) => {
  if (!categoryName || !String(categoryName).trim()) return [];

  const category = await Category.findOne({
    name: { $regex: String(categoryName).trim(), $options: "i" },
  });
  if (!category) return [];

  const products = await Product.find({ category: category._id })
    .populate("category", "name")
    .limit(10);

  return Promise.all(products.map(attachTopReview));
};

const getOffers = async () => {
  const now = new Date();
  const offers = await Offer.find({
    isActive: true,
    startTime: { $lte: now },
    endTime: { $gte: now },
  })
    .populate("products", "name price")
    .populate("categories", "name")
    .lean();

  return offers.map(sanitizeOffer);
};

/**
 * Normalize tracking IDs the same way the public /orders/track endpoint does.
 * Accepts: "ORD-123", "ord-123", "track ORD-123 please", etc.
 */
const normalizeTrackingId = (raw) => {
  if (!raw) return "";
  const text = String(raw).trim().toUpperCase();

  const match = text.match(/ORD-\d+/);
  if (match) return match[0];

  // Fallback: strip spaces and keep alphanumeric + hyphen
  return text.replace(/\s+/g, "");
};

const trackOrder = async (trackingId) => {
  const id = normalizeTrackingId(trackingId);
  if (!id) {
    return {
      found: false,
      message: "No valid tracking ID was provided. Ask the user for an ID like ORD-1739123456789.",
    };
  }

  const order = await Order.findOne({ trackingId: id }).lean();
  return sanitizeOrderForChat(order);
};

const checkProduct = async (productName) => {
  if (!productName || !String(productName).trim()) return null;

  const product = await Product.findOne({
    name: { $regex: String(productName).trim(), $options: "i" },
  }).populate("category", "name");

  return attachTopReview(product);
};

/*
================================================
GROQ TOOL SCHEMAS
================================================
*/
const tools = [
  {
    type: "function",
    function: {
      name: "searchProducts",
      description: "Search food products by keyword, ingredient, or name.",
      parameters: {
        type: "object",
        properties: {
          query: { type: "string", description: "Search term (e.g. spicy, pasta)" },
        },
        required: ["query"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "getCheapestProducts",
      description: "Fetch the cheapest food items.",
      parameters: {
        type: "object",
        properties: {
          limit: { type: "number", description: "How many items (default 5, max 10)" },
        },
      },
    },
  },
  {
    type: "function",
    function: {
      name: "getMostExpensiveProducts",
      description: "Fetch the most expensive / premium food items.",
      parameters: {
        type: "object",
        properties: {
          limit: { type: "number", description: "How many items (default 5, max 10)" },
        },
      },
    },
  },
  {
    type: "function",
    function: {
      name: "getTopRatedProducts",
      description: "Fetch best-rated / most popular dishes.",
      parameters: {
        type: "object",
        properties: {
          limit: { type: "number", description: "How many items (default 5, max 10)" },
        },
      },
    },
  },
  {
    type: "function",
    function: {
      name: "getCategoryProducts",
      description: "Get products in a menu category (Pizza, Desserts, Drinks, etc.).",
      parameters: {
        type: "object",
        properties: {
          categoryName: { type: "string", description: "Category name" },
        },
        required: ["categoryName"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "getOffers",
      description: "Fetch active promotional offers and discounts.",
      parameters: { type: "object", properties: {} },
    },
  },
  {
    type: "function",
    function: {
      name: "trackOrder",
      description:
        "Look up a real order by tracking ID (format ORD-…). Call only when the user provided an ID.",
      parameters: {
        type: "object",
        properties: {
          trackingId: {
            type: "string",
            description: "Order tracking ID, e.g. ORD-1739123456789",
          },
        },
        required: ["trackingId"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "checkProduct",
      description: "Check if a specific food item exists and return its details.",
      parameters: {
        type: "object",
        properties: {
          productName: { type: "string", description: "Product name (exact or partial)" },
        },
        required: ["productName"],
      },
    },
  },
];

const TOOL_HANDLERS = {
  searchProducts: (args) => searchProducts(args.query),
  getCheapestProducts: (args) => getCheapestProducts(args.limit),
  getMostExpensiveProducts: (args) => getMostExpensiveProducts(args.limit),
  getTopRatedProducts: (args) => getTopRatedProducts(args.limit),
  getCategoryProducts: (args) => getCategoryProducts(args.categoryName),
  getOffers: () => getOffers(),
  trackOrder: (args) => trackOrder(args.trackingId),
  checkProduct: (args) => checkProduct(args.productName),
};

const sanitizeIncomingMessages = (messages) => {
  if (!Array.isArray(messages)) return null;

  return messages
    .filter(
      (m) =>
        m &&
        ALLOWED_ROLES.has(m.role) &&
        typeof m.content === "string" &&
        m.content.trim().length > 0
    )
    .map((m) => ({
      role: m.role,
      content: m.content.slice(0, MAX_MESSAGE_CHARS),
    }))
    .slice(-MAX_HISTORY_LEN);
};

const executeToolCall = async (toolCall) => {
  const functionName = toolCall.function?.name;
  let functionArgs = {};

  try {
    functionArgs = JSON.parse(toolCall.function?.arguments || "{}");
  } catch {
    console.error(`Malformed arguments for tool ${functionName}:`, toolCall.function?.arguments);
  }

  const handler = TOOL_HANDLERS[functionName];
  let functionResult;

  try {
    if (!handler) {
      functionResult = { error: `Unknown tool: ${functionName}` };
    } else {
      functionResult = await handler(functionArgs);
    }
  } catch (err) {
    console.error(`Tool ${functionName} failed:`, err.message);
    functionResult = {
      error: `Tool ${functionName} failed. Tell the user briefly and offer to retry.`,
    };
  }

  return {
    role: "tool",
    tool_call_id: toolCall.id,
    name: functionName,
    content: JSON.stringify(functionResult ?? null),
  };
};

/*
================================================
MAIN CHAT CONTROLLER
================================================
*/
export const handleChat = async (req, res) => {
  try {
    if (!process.env.GROQ_API_KEY) {
      return res.status(503).json({ error: "AI service is not configured." });
    }

    const cleaned = sanitizeIncomingMessages(req.body?.messages);
    if (!cleaned || cleaned.length === 0) {
      return res.status(400).json({ error: "A valid messages array is required." });
    }

    const conversationHistory = [
      { role: "system", content: FOOD_AI_PROMPT },
      ...cleaned,
    ];

    let response = await groq.chat.completions.create({
      model: CHAT_MODEL,
      messages: conversationHistory,
      tools,
      tool_choice: "auto",
      temperature: 0.4,
    });

    const responseMessage = response.choices?.[0]?.message;
    if (!responseMessage) {
      return res.status(502).json({ error: "Empty response from AI provider." });
    }

    if (responseMessage.tool_calls?.length) {
      conversationHistory.push(responseMessage);

      const resolvedToolMessages = await Promise.all(
        responseMessage.tool_calls.map(executeToolCall)
      );
      conversationHistory.push(...resolvedToolMessages);

      const finalResponse = await groq.chat.completions.create({
        model: CHAT_MODEL,
        messages: conversationHistory,
        temperature: 0.4,
      });

      const content =
        finalResponse.choices?.[0]?.message?.content ||
        "I looked that up, but something went wrong summarizing it. Please try again.";

      return res.json({ response: content });
    }

    return res.json({
      response:
        responseMessage.content ||
        "I'm here to help with food, deals, and order tracking — what can I get you?",
    });
  } catch (error) {
    console.error("Chatbot Controller Error:", error);
    return res.status(500).json({
      error: "Internal Server Error in Chatbot backend.",
    });
  }
};

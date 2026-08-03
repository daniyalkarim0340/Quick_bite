import Product from "../models/productModel.js";
import Offer from "../models/offer.model.js";

// ─── Address ────────────────────────────────────────────────────────────────

/**
 * Validates and normalises a delivery address.
 * Throws a shaped error if required fields are missing.
 */
const validateAddress = (address) => {
    const street = String(address?.street || "").trim();
    const city = String(address?.city || "").trim();
    const phone = String(address?.phone || "").trim();

    if (!street || !city || !phone)
        throw { status: 400, message: "Delivery address (street, city, phone) is required" };

    return { street, city, phone };
};

// ─── Price ───────────────────────────────────────────────────────────────────

/**
 * Returns the unit price for a product.
 * Falls back to variants if the top-level price is missing/invalid.
 */
const resolveUnitPrice = (product, requestedSize) => {
    let price = Number(product.price);

    if ((!Number.isFinite(price) || price <= 0) && product.variants?.length > 0) {
        const match = product.variants.find(
            (v) => String(v.size || "").toLowerCase() === requestedSize
        );
        price = Number(match?.price) || Number(product.variants[0]?.price);
    }

    if (!Number.isFinite(price) || price <= 0)
        throw { status: 400, message: `Invalid price for product "${product.name}"` };

    return price;
};

// ─── Offer discount ──────────────────────────────────────────────────────────

/**
 * Looks up an active offer and returns the per-unit discount.
 * Returns zero discount when no valid offer is found.
 */
const resolveOfferDiscount = async (product, unitPrice, offerId) => {
    if (!offerId) return { discount: 0, offer: null };

    const now = new Date();
    const found = await Offer.findOne({
        _id: offerId,
        isActive: true,
        startTime: { $lte: now },
        endTime: { $gte: now },
    });

    if (!found) return { discount: 0, offer: null };

    const inOffer =
        found.products.some((p) => p.toString() === product._id.toString()) ||
        found.categories.some((c) => c.toString() === product.category?.toString());

    if (!inOffer) return { discount: 0, offer: null };

    const discount =
        found.discountType === "percentage"
            ? unitPrice * (found.discountValue / 100)
            : Math.min(found.discountValue, unitPrice);

    return { discount, offer: found };
};

// ─── Single item builder ──────────────────────────────────────────────────────

/**
 * Validates one raw item, fetches the product, resolves the final price,
 * and returns a fully shaped order item + its total cost.
 *
 * @param {object}  rawItem      - { product, size, quantity, offerId? }
 * @param {boolean} applyOffers  - Whether to apply offer / bulk discounts
 */
const buildSingleItem = async (rawItem, applyOffers = false) => {
    const product = await Product.findById(rawItem.product);
    if (!product) throw { status: 404, message: "Product not found" };

    const quantity = Number(rawItem.quantity);
    if (!Number.isFinite(quantity) || quantity <= 0)
        throw { status: 400, message: "Invalid item quantity" };

    const requestedSize = String(rawItem.size || "standard").toLowerCase().trim();
    const unitPrice = resolveUnitPrice(product, requestedSize);

    // Offer discount (only for customer-side orders)
    let offerDiscount = 0;
    let appliedOffer = null;
    if (applyOffers && rawItem.offerId) {
        ({ discount: offerDiscount, offer: appliedOffer } =
            await resolveOfferDiscount(product, unitPrice, rawItem.offerId));
    }

    const priceAfterOffer = unitPrice - offerDiscount;

    // Bulk discount: 5 % when quantity >= 3 (only for customer-side orders)
    const subtotal = priceAfterOffer * quantity;
    const bulkDiscount = applyOffers && quantity >= 3 ? subtotal * 0.05 : 0;
    const itemTotal = subtotal - bulkDiscount;

    const shapedItem = {
        product: product._id,
        name: product.name,
        price: priceAfterOffer,
        quantity,
        size: rawItem.size,
        image: product.image?.secure_url || null,
        originalPrice: unitPrice,
        ...(offerDiscount > 0 && { offerDiscount, offerTitle: appliedOffer?.title }),
        ...(bulkDiscount > 0 && { discount: bulkDiscount, discountRate: 5 }),
    };

    return { shapedItem, itemTotal };
};

// ─── Items array builder ──────────────────────────────────────────────────────

/**
 * Processes all items and returns the verified list + running total.
 */
const buildItemsList = async (rawItems, applyOffers = false) => {
    if (!Array.isArray(rawItems) || rawItems.length === 0)
        throw { status: 400, message: "Order items are required" };

    let totalAmount = 0;
    const verifiedItems = [];

    for (const rawItem of rawItems) {
        const { shapedItem, itemTotal } = await buildSingleItem(rawItem, applyOffers);
        verifiedItems.push(shapedItem);
        totalAmount += itemTotal;
    }

    return { verifiedItems, totalAmount };
};

export { validateAddress, buildItemsList };
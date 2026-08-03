import mongoose from "mongoose";

mongoose.connect("mongodb://localhost:27017/foodweb");

const menuSchema = new mongoose.Schema({
  title: String,
  description: String,
  category: String,
  basePrice: Number,
  stock: Number,
  image: String,
});

const products = mongoose.model("products", menuSchema);

// 🍟 + 🥤 DATA (6 Fries + 6 Cold Drinks)
const menuItems = [
  // 🍟 FRIES (6)
  {
    title: "Regular Fries",
    description: "Crispy golden potato fries with light salt.",
    category: "fries",
    basePrice: 2.49,
    stock: 50,
    image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5",
  },
  {
    title: "Cheese Fries",
    description: "Fries topped with melted cheddar cheese.",
    category: "fries",
    basePrice: 3.49,
    stock: 40,
    image: "https://images.unsplash.com/photo-1606756790138-261d2b21cd88",
  },
  {
    title: "Loaded Fries",
    description: "Fries with cheese, sauces, and toppings.",
    category: "fries",
    basePrice: 4.49,
    stock: 25,
    image: "https://images.unsplash.com/photo-1625944525903-b0b9f0b92b8c",
  },
  {
    title: "Curly Fries",
    description: "Spiral-cut seasoned crispy fries.",
    category: "fries",
    basePrice: 3.29,
    stock: 30,
    image: "https://images.unsplash.com/photo-1630687576151-c3c4d6c2f0e6",
  },
  {
    title: "Peri Peri Fries",
    description: "Spicy peri peri flavored fries.",
    category: "fries",
    basePrice: 3.79,
    stock: 28,
    image: "https://images.unsplash.com/photo-1598679253544-2c97992403ea",
  },
  {
    title: "Garlic Parmesan Fries",
    description: "Fries tossed in garlic butter and parmesan.",
    category: "fries",
    basePrice: 4.19,
    stock: 22,
    image: "https://images.unsplash.com/photo-1617196037304-1f5c9b8b87b4",
  },

  // 🥤 COLD DRINKS (6)
  {
    title: "Coca-Cola",
    description: "Chilled classic Coca-Cola.",
    category: "colddrinks",
    basePrice: 1.99,
    stock: 60,
    image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13",
  },
  {
    title: "Pepsi",
    description: "Refreshing Pepsi served cold.",
    category: "colddrinks",
    basePrice: 1.89,
    stock: 55,
    image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e",
  },
  {
    title: "Sprite",
    description: "Lemon-lime refreshing soft drink.",
    category: "colddrinks",
    basePrice: 1.79,
    stock: 50,
    image: "https://images.unsplash.com/photo-1581009137042-c552e485697a",
  },
  {
    title: "Fanta Orange",
    description: "Orange flavored fizzy drink.",
    category: "colddrinks",
    basePrice: 1.79,
    stock: 45,
    image: "https://images.unsplash.com/photo-1624517452488-04869289c4ca",
  },
  {
    title: "Iced Tea",
    description: "Chilled sweet iced tea.",
    category: "colddrinks",
    basePrice: 2.29,
    stock: 35,
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc",
  },
  {
    title: "Cold Coffee",
    description: "Creamy chilled coffee drink.",
    category: "colddrinks",
    basePrice: 2.99,
    stock: 30,
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
  },
];

// 🚀 Seed Function
const seedDB = async () => {
  try {
    await products.deleteMany(); // optional
    await products.insertMany(menuItems);
    console.log("✅ 12 items inserted (6 fries + 6 drinks)");
  } catch (err) {
    console.error(err);
  } finally {
    mongoose.connection.close();
  }
};

seedDB();
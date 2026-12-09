const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware: allows the server to read JSON request bodies
app.use(express.json());

// Middleware: allows the React app (a different origin) to call this API.
// Any local port is allowed in development, so Vite picking 5174 or 5175
// (because 5173 was busy) still works. Set CLIENT_URL in production.
const allowedOrigins = (process.env.CLIENT_URL || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) return callback(null, true);
      if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} is not allowed`));
    },
  }),
);

// Products data (temporary in-memory store, will move to a database)
const products = [
  {
    id: 1,
    name: "iPhone 15",
    price: 70000,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600",
    description:
      "Experience powerful performance, a premium design, and an advanced camera with this iPhone.",
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    price: 1500,
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600",
    description:
      "A comfortable keyboard designed for everyday typing, study, and work.",
  },
  {
    id: 3,
    name: "Wireless Headphones",
    price: 2000,
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    description:
      "Enjoy your favourite music with comfortable headphones and clear sound.",
  },
  {
    id: 4,
    name: "Ultrabook Laptop",
    price: 55000,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
    description:
      "A versatile laptop for productivity, development, entertainment, and daily tasks.",
  },
  {
    id: 5,
    name: "Smart Watch",
    price: 4999,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    description:
      "Track your fitness, notifications, and health from your wrist with this smart watch.",
  },
  {
    id: 6,
    name: "Bluetooth Speaker",
    price: 2799,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
    description:
      "Portable speaker with deep bass and long battery life for parties and travel.",
  },
  {
    id: 7,
    name: "DSLR Camera",
    price: 42999,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600",
    description:
      "Capture sharp photos and smooth videos with this beginner-friendly DSLR camera.",
  },
  {
    id: 8,
    name: "Classic Sunglasses",
    price: 1299,
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    description:
      "UV-protected sunglasses with a lightweight frame that suits every outfit.",
  },
  {
    id: 9,
    name: "Travel Backpack",
    price: 2499,
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    description:
      "A spacious, water-resistant backpack with a padded laptop compartment.",
  },
  {
    id: 10,
    name: "Cotton T-Shirt",
    price: 799,
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    description:
      "Soft 100% cotton t-shirt with a relaxed fit, perfect for everyday wear.",
  },
  {
    id: 11,
    name: "Slim Fit Jeans",
    price: 1999,
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600",
    description:
      "Stretchable slim fit denim jeans that stay comfortable all day long.",
  },
  {
    id: 12,
    name: "Leather Jacket",
    price: 5499,
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600",
    description:
      "A bold leather jacket with a smooth finish and warm inner lining.",
  },
  {
    id: 13,
    name: "Running Shoes",
    price: 3499,
    category: "Footwear",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    description:
      "Lightweight running shoes with responsive cushioning for daily runs.",
  },
  {
    id: 14,
    name: "Street Sneakers",
    price: 2999,
    category: "Footwear",
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600",
    description:
      "Stylish sneakers with a grippy sole, built for city streets and college days.",
  },
  {
    id: 15,
    name: "Table Lamp",
    price: 1899,
    category: "Home",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
    description:
      "A warm, minimal table lamp that adds a cozy glow to your study or bedroom.",
  },
  {
    id: 16,
    name: "Lounge Chair",
    price: 8999,
    category: "Home",
    image:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600",
    description:
      "A comfortable lounge chair with a solid frame and soft fabric upholstery.",
  },
  {
    id: 17,
    name: "Coffee Mug Set",
    price: 599,
    category: "Home",
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600",
    description:
      "A set of ceramic mugs that keep your tea and coffee warm for longer.",
  },
  {
    id: 18,
    name: "Vitamin C Serum",
    price: 799,
    category: "Beauty",
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600",
    description:
      "Brightening face serum with vitamin C for a fresh, even-toned glow.",
  },
  {
    id: 19,
    name: "Luxury Perfume",
    price: 2499,
    category: "Beauty",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600",
    description:
      "A long-lasting fragrance with floral and woody notes for every occasion.",
  },
  {
    id: 20,
    name: "Yoga Mat",
    price: 899,
    category: "Sports",
    image:
      "https://images.unsplash.com/photo-1591291621164-2c6367723315?w=600",
    description:
      "Anti-slip yoga mat with extra cushioning for workouts at home or the gym.",
  },
  {
    id: 21,
    name: "Dumbbell Set",
    price: 1799,
    category: "Sports",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600",
    description:
      "Adjustable dumbbells with a comfortable grip for strength training.",
  },
];

// First test API
app.get("/", (req, res) => {
  res.send("ShopSphere backend is running!");
});

// Products API
app.get("/api/products", (req, res) => {
  res.json(products);
});

// Single product API
app.get("/api/products/:id", (req, res) => {
  const product = products.find(
    (item) => item.id === Number(req.params.id),
  );

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

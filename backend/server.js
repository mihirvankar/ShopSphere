const express = require("express");

const app = express();
const PORT = 5000;

// Middleware: allows the server to read JSON request bodies
app.use(express.json());

// First test API
app.get("/", (req, res) => {
  res.send("ShopSphere backend is running!");
});

// Products API
app.get("/api/products", (req, res) => {
  const products = [
    {
      id: 1,
      name: "iPhone",
      price: 70000,
    },
    {
      id: 2,
      name: "Keyboard",
      price: 1500,
    },
    {
      id: 3,
      name: "Headphones",
      price: 2000,
    },
  ];

  res.json(products);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Fake "database"
const products = [
  { id: 1, name: "Laptop", price: 75000, description: "A powerful laptop for work and gaming." },
  { id: 2, name: "Phone", price: 35000, description: "A smartphone with a great camera." },
  { id: 3, name: "Headphones", price: 3000, description: "Noise-cancelling over-ear headphones." },
];

// Routes
app.get("/", (req, res) => {
  res.send("Mini E-commerce API is running");
});

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.get("/api/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

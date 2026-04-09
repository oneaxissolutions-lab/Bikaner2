const express = require("express");
const cors = require("cors");

const app = express(); // ⚠️ YE LINE SABSE IMPORTANT
app.use(cors());
app.use(express.json());

/* ===========================
   TEMP DATABASE
=========================== */
let orders = [];
let products = [];

/* ===========================
   📦 PRODUCTS API
=========================== */

// GET PRODUCTS
app.get("/api/products", (req, res) => {
  const { system } = req.query;

  if (system && system !== "all") {
    return res.json(products.filter(p => p.system === system));
  }

  res.json(products);
});

// ADD PRODUCT
app.post("/api/products", (req, res) => {
  const { name, price, system, cat } = req.body;

  const product = {
    _id: Date.now().toString(),
    name,
    price: Number(price),
    system: system || "system1",
    cat: cat || "sweets"
  };

  products.push(product);

  res.json({ success: true, product });
});

// DELETE PRODUCT
app.delete("/api/products/:id", (req, res) => {
  products = products.filter(p => p._id !== req.params.id);
  res.json({ success: true });
});

// UPDATE PRODUCT
app.put("/api/products/:id", (req, res) => {
  products = products.map(p =>
    p._id === req.params.id ? { ...p, ...req.body } : p
  );
  res.json({ success: true });
});

/* ===========================
   🧾 ORDERS API
=========================== */

// GET ORDERS
app.get("/orders", (req, res) => {
  const { system } = req.query;

  if (system && system !== "all") {
    return res.json(orders.filter(o => o.system === system));
  }

  res.json(orders);
});

// ADD ORDER
app.post("/orders", (req, res) => {
  const { cart, system } = req.body;

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const order = {
    _id: Date.now().toString(),
    items: cart,
    total,
    system: system || "system1",
    date: new Date()
  };

  orders.push(order);

  res.json({ success: true, order });
});

// DELETE ORDER
app.delete("/orders/:id", (req, res) => {
  orders = orders.filter(o => o._id !== req.params.id);
  res.json({ success: true });
});

// UPDATE ORDER
app.put("/orders/:id", (req, res) => {
  orders = orders.map(o =>
    o._id === req.params.id ? { ...o, ...req.body } : o
  );
  res.json({ success: true });
});

/* ===========================
   🚀 START SERVER
=========================== */
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
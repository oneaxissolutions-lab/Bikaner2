import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import multer from "multer";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

//////////////////////////////////////
// DB
//////////////////////////////////////
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ DB Connected"))
  .catch((err) => console.log(err));

//////////////////////////////////////
// SCHEMA
//////////////////////////////////////

const productSchema = new mongoose.Schema({
  name: String,

  // 🔥 STRING PRICE (300/kg allowed)
  price: String,

  // 🔥 numeric for calculation
  priceValue: Number,

  system: String,
  image: String,
  deleted: { type: Boolean, default: false },
});

const orderSchema = new mongoose.Schema({
  items: Array,
  total: Number,
  system: String,
  date: { type: Date, default: Date.now },
  deleted: { type: Boolean, default: false },
});

const Product = mongoose.model("Product", productSchema);
const Order = mongoose.model("Order", orderSchema);

//////////////////////////////////////
// MULTER
//////////////////////////////////////

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});

const upload = multer({ storage });

//////////////////////////////////////
// PRODUCTS
//////////////////////////////////////

// 🔥 ADD PRODUCT
app.post("/api/products", upload.single("image"), async (req, res) => {
  try {
    const { name, price, system } = req.body;

    // 🔥 number extract (300/kg → 300)
    const numeric = parseFloat(price);

    const p = new Product({
      name,
      price,
      priceValue: isNaN(numeric) ? 0 : numeric,
      system,
      image: req.file ? `/uploads/${req.file.filename}` : "",
    });

    await p.save();
    res.json(p);
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Error adding product" });
  }
});


// 🔥 GET PRODUCTS (FIXED FILTER)
app.get("/api/products", async (req, res) => {
  try {
    const { system } = req.query;
    let products;

    // ✅ ALL → only common products
    if (!system || system === "all") {
      products = await Product.find({
        deleted: false,
        system: "common"
      });
    } 
    // ✅ specific system → system + common
    else {
      products = await Product.find({
        deleted: false,
        $or: [
          { system: system },
          { system: "common" }
        ]
      });
    }

    res.json(products);
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Fetch error" });
  }
});
// 🔥 DELETE PRODUCT (SOFT DELETE)
app.delete("/api/products/:id", async (req, res) => {
  await Product.findByIdAndUpdate(req.params.id, { deleted: true });
  res.json({ msg: "Deleted" });
});


// 🔥 UPDATE PRODUCT
app.put("/api/products/:id", async (req, res) => {
  try {
    const { name, price } = req.body;

    const numeric = parseFloat(price);

    await Product.findByIdAndUpdate(req.params.id, {
      name,
      price,
      priceValue: isNaN(numeric) ? 0 : numeric,
    });

    res.json({ msg: "Updated" });
  } catch (err) {
    res.status(500).json({ msg: "Update error" });
  }
});

//////////////////////////////////////
// ORDERS
//////////////////////////////////////

// 🔥 ADD ORDER (FIXED)
app.post("/orders", async (req, res) => {
  try {
    const { items, system } = req.body;

    if (!items) return res.status(400).json({ msg: "No items" });

    // 🔥 total using priceValue
    const total = items.reduce(
      (sum, i) => sum + (i.priceValue || parseFloat(i.price) || 0) * i.qty,
      0
    );

    const order = new Order({
      items,
      total,
      system,
    });

    await order.save();
    res.json(order);
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Order error" });
  }
});


// 🔥 GET ORDERS (FIXED)
app.get("/orders", async (req, res) => {
  try {
    const { system } = req.query;

    let filter = { deleted: false };

    if (system && system !== "all") {
      filter.system = system;
    }

    const orders = await Order.find(filter).sort({ date: -1 });

    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: "Order fetch error" });
  }
});


// 🔥 DELETE ORDER
app.delete("/orders/:id", async (req, res) => {
  await Order.findByIdAndUpdate(req.params.id, { deleted: true });
  res.json({ msg: "Deleted" });
});


// 🔥 UPDATE ORDER
app.put("/orders/:id", async (req, res) => {
  const { items } = req.body;

  const total = items.reduce(
    (s, i) => s + (i.priceValue || parseFloat(i.price) || 0) * i.qty,
    0
  );

  await Order.findByIdAndUpdate(req.params.id, {
    items,
    total,
  });

  res.json({ msg: "Updated" });
});

//////////////////////////////////////

app.listen(5000, () =>
  console.log("🚀 Server running on http://localhost:5000")
);
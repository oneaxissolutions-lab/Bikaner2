import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

/* GET ALL */
router.get("/", async (req, res) => {
  try {
    const data = await Product.find();
    res.json(data);
  } catch {
    res.status(500).json({ error: "Fetch failed" });
  }
});

/* ADD */
router.post("/", async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    await newProduct.save();
    res.json(newProduct);
  } catch {
    res.status(500).json({ error: "Add failed" });
  }
});

/* DELETE */
router.delete("/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: "Delete failed" });
  }
});

export default router;
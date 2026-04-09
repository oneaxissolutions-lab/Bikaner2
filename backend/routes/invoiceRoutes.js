import express from "express";
import Invoice from "../models/Invoice.js";

const router = express.Router();

/* GET (SYSTEM FILTER) */
router.get("/", async (req, res) => {
  try {
    const { system } = req.query;

    let filter = {};
    if (system && system !== "all") {
      filter.system = system;
    }

    const data = await Invoice.find(filter).sort({ date: -1 });
    res.json(data);
  } catch {
    res.status(500).json({ error: "Fetch failed" });
  }
});

/* CREATE */
router.post("/", async (req, res) => {
  try {
    const { cart, system, payment } = req.body;

    let subtotal = 0;
    let gstTotal = 0;

    const items = cart.map(item => {
      const price = Number(item.price);
      const qty = Number(item.qty);
      const gst = Number(item.gst || 5);

      const total = price * qty;
      const gstAmt = (total * gst) / 100;

      subtotal += total;
      gstTotal += gstAmt;

      return { name: item.name, price, qty, gst };
    });

    const finalTotal = Math.round(subtotal + gstTotal);

    const invoice = new Invoice({
      items,
      total: finalTotal,
      gstTotal,
      system,
      payment,
    });

    await invoice.save();

    res.json({ success: true, invoice });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Create failed" });
  }
});

/* DELETE */
router.delete("/:id", async (req, res) => {
  try {
    await Invoice.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: "Delete failed" });
  }
});

/* UPDATE */
router.put("/:id", async (req, res) => {
  try {
    const updated = await Invoice.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch {
    res.status(500).json({ error: "Update failed" });
  }
});

export default router;
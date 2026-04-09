import mongoose from "mongoose";

const invoiceSchema = new mongoose.Schema({
  items: [
    {
      name: String,
      price: Number,
      qty: Number,
      gst: Number,
    },
  ],

  total: Number,
  gstTotal: Number,

  system: {
    type: String,
    default: "system1",
  },

  payment: {
    type: String,
    default: "cash",
  },

  date: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Invoice", invoiceSchema);
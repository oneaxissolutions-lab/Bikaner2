import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: String,
    price: Number,
    system: String,
    cat: String,
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },

    system: {
      type: String,
      required: true,
    },

    image: {
      type: String, // ✅ IMPORTANT (image path store karega)
      default: "",
    },

    cat: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
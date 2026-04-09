import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  gst: {
    type: Number,
    default: 5,
  },
  image: {
    type: String,
    default: "",
  },
});

export default mongoose.model("Product", productSchema);
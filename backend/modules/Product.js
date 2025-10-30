import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  quantity: Number,
  price: Number,
  supplier: String,
  date_added: { type: Date, default: Date.now }
});

export default mongoose.model("Product", productSchema);

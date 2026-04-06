import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String, required: true },
  category: { type: String },
  color: { type: String },
  height: { type: Number },
  width: { type: Number },
});

const Product = mongoose.model("Product", productSchema);
export default Product;

import Product from "../models/products.js";

export const createProduct = async (req, res) => {
  const { name, price, description, category, color, height, width } =
    await req.body;
  try {
    const product = new Product({
      name,
      price,
      description,
      category,
      color,
      height,
      width,
    });
    await product.save();
    res.status(201).json({ message: "Product created successfully", product });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

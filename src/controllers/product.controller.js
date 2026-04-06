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

export const getProducts = async (req, res) => {
  const { limit } = req.query;
  try {
    const products = await Product.find().limit(limit).sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getProductById = async (req, res) => {
  const { id } = req.params;
  try {
    const product = await Product.findById(id);
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateProduct = async (req, res) => {
  const { id } = req.params;
  const { name, price, description, category, color, height, width } =
    await req.body;
  try {
    const product = await Product.findByIdAndUpdate(
      id,
      { name, price, description, category, color, height, width },
      { new: true },
    );
    res.status(200).json({ message: "Product updated successfully", product });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  const { id } = req.params;
  try {
    await Product.findByIdAndDelete(id);
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteAllProducts = async (req, res) => {
  try {
    await Product.deleteMany({});
    res.status(200).json({ message: "All Products deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

import express from "express";
import { PORT } from "./config/env.js";
import connectToDatabase from "./utils/db.js";
import {
  createProduct,
  getProductById,
  getProducts,
  updateProduct,
} from "./controllers/product.controller.js";

const app = express();

// Health routes
app.get("/health", (req, res) => {
  res.send("OK");
});

app.head("/health", (req, res) => {
  res.send("OK");
});

app.use(express.json());

app.post("/products", createProduct);
app.get("/products", getProducts);
app.get("/products/:id", getProductById);
app.put("/products/:id", updateProduct);

app.listen(PORT ?? 4000, async () => {
  console.log(`Server started running on port ${PORT ?? 4000}`);
  await connectToDatabase();
  console.log(`MongoDB connected!`);
});

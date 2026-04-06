import express from "express";
import { PORT } from "./config/env.js";
import connectToDatabase from "./utils/db.js";

const app = express();

// Health routes
app.get("/health", (req, res) => {
  res.send("OK");
});

app.head("/health", (req, res) => {
  res.send("OK");
});

app.listen(PORT ?? 4000, async () => {
  console.log(`Server started running on port ${PORT ?? 4000}`);
  await connectToDatabase();
  console.log(`MongoDB connected!`);
});

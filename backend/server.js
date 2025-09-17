import express from "express";
import mongoose from "mongoose";
import Product from "./models/Product.js";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors()); // allow frontend to fetch from different port

// connect to MongoDB
mongoose.connect("mongodb+srv://ragul:raksha1234@mern.y1pabnc.mongodb.net/crackersdb?retryWrites=true&w=majority")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// GET all products
app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// start server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

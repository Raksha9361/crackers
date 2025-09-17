// seed.js (dotenv)
import mongoose from "mongoose";
import Product from "./models/Product.js";
import dotenv from "dotenv";
dotenv.config();

const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) {
  console.error("MONGO_URI not set in .env");
  process.exit(1);
}

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB");

    const sampleProducts = [
      { name: "Sparklers Pack", price: 200, stock: 50, category: "Sparklers" },
      { name: "Sky Rocket", price: 350, stock: 30, category: "Rockets" },
      { name: "Flower Pot", price: 120, stock: 40, category: "Fountains" },
      { name: "Ground Spinner", price: 80, stock: 60, category: "Spinners" },
      { name: "Flash Bomb", price: 500, stock: 10, category: "Bombs" }
    ];

    const created = await Product.insertMany(sampleProducts);
    console.log("Inserted", created.length, "products ✅");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error seeding:", err);
    process.exit(1);
  }
}

seed();

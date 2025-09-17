import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  products: [{ product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" }, quantity: Number }],
  totalAmount: Number,
  status: { type: String, default: "Pending" },
  customerName: String,
  customerEmail: String
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);

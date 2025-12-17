const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  sessionId: { type: String, required: true },
  customerEmail: { type: String },
  amountTotal: { type: Number },
  currency: { type: String },
  paymentStatus: { type: String },
  productName: { type: String },
  priceId: { type: String },
  paymentMethodId: { type: String },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Order", orderSchema);

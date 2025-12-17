const mongoose = require("mongoose");

const PlanSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true, 
    },

    name: {
      type: String,
      required: true, 
    },

    amount: {
      type: Number,
      required: true, 
    },

    currency: {
      type: String,
      required: true,
      default: "inr",
    },

    interval: {
      type: String,
      required: true,
      enum: ["day", "week", "month", "year"], 
    },
   
    productId: {
      type: String,
      default: null, 
    },

    priceId: {
      type: String,
      default: null, 
    },

    active: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true, 
  }
);

module.exports = mongoose.model("Plan", PlanSchema);

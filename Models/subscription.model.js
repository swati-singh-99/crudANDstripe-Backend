const mongoose = require("mongoose");

const SubscriptionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

    customerId: { type: String, required: true },
    subscriptionId: { type: String, required: true },
    email: { type: String },

    priceId: { type: String },
    planKey: { type: String },

    status: {
      type: String,
      enum: ["active", "canceled", "past_due", "trialing", "unpaid"],
      default: "active",
    },

    planChangedAt: {
      type: Date,
    },

    plan_start:  {
      type: Date,
    },

    plan_end:  {
      type: Date,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Subscription", SubscriptionSchema);

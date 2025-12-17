const stripe = require("../config/stripe")
const Subscription = require("../Models/subscription.model")
const plans = require("../config/plans.config")
const User = require("../Models/user.model")

const createFreeTrial = async (req, res) => {
    try {
      const { planKey } = req.body;
      const userId = req.user.id;
      const selectedPlan = plans.find((p) => p.key === planKey);

      if (!selectedPlan) {
        return res.status(400).json({ error: "Invalid plan selected" });
      }

      const existing = await Subscription.findOne({
        userId,
        status: { $in: ["active", "trialing"] },
      });
      if (existing) {
        return res
          .status(400)
          .json({ error: "User already has a subscription" });
      }

      const user = await User.findById(userId);
      if (!user) return res.status(400).json({ error: "User not found" });

      const customers = await stripe.customers.list({
        email: user.email,
        limit: 1,
      });

      let customer = customers.data[0];
      if (!customer) {
        customer = await stripe.customers.create({ email: user.email });
      }

      const subscription = await stripe.subscriptions.create({
        customer: customer.id,
        items: [{ price: selectedPlan.priceId }],
        trial_period_days: 14,
        payment_behavior: "allow_incomplete",
        metadata: { userId, planKey, priceId: selectedPlan.priceId },
      });

      await Subscription.create({
        userId,
        customerId: customer.id,
        subscriptionId: subscription.id,
        email: customer.email,
        planKey,
        priceId: selectedPlan.priceId,
        status: subscription.status,
        trial_start: subscription.trial_start,
        trial_end: subscription.trial_end,
      });

      res.json({ message: "Free trial started", subscription });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: err.message });
    }
}

module.exports = createFreeTrial;
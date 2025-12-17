const stripe = require("../config/stripe");
const plans = require("../config/plans.config");
const Subscription = require("../Models/subscription.model")

const createSubscription = async (req, res) => {
  try {
    const { planKey } = req.body;
    const userId = req.user.id;
    console.log("id=", userId);

    const exist = await Subscription.findOne({userId})
    
    if(exist){
      return res.json({msg: "User already has Subscription"})
    }

    const selectedPlan = plans.find(p => p.key === planKey);

    if (!selectedPlan) {
      return res.status(400).json({ error: "Invalid plan selected" });
    }

    // Create Stripe Product dynamically
    const product = await stripe.products.create({
      name: selectedPlan.name,
    });

    // Create recurring price dynamically
    const price = await stripe.prices.create({
      unit_amount: selectedPlan.amount * 100,
      currency: selectedPlan.currency,
      recurring: { interval: selectedPlan.interval },
      product: product.id,
    });

    // Create checkout session
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      line_items: [
        {
          price: price.id,
          quantity: 1,
        },
      ],

      metadata: {
        priceId: price.id,
        planKey: selectedPlan.key,
        userId: req.user?._id?.toString(),
      },

      success_url: "https://stripe.com/success",
      cancel_url: "https://stripe.com/cancel",
    });

    res.json({ url: session.url });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = createSubscription;

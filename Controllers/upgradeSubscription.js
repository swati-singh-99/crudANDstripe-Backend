const stripe = require("../config/stripe");
const Subscription = require("../Models/subscription.model");
const Plan = require("../Models/plans.model");

const upgradeSubscription = async (req, res) => {
  try {
    const { planKey } = req.body;
    const userId = req.user.id;
     console.log("id=", userId);

    //  Validate plan
    const plan = await Plan.findOne({ key: planKey });
    if (!plan) {
      return res.status(400).json({ error: "Invalid plan" });
    }

    console.log("plan======",plan)

    //  Get active subscription from DB
    const subDoc = await Subscription.findOne({
      userId,
      status: "active",
    });

    if (!subDoc) {
      return res.status(400).json({ error: "No active subscription found" });
    }

    // Get Stripe subscription
    const stripeSub = await stripe.subscriptions.retrieve(
      subDoc.subscriptionId
    );

    // Update subscription price
    await stripe.subscriptions.update(stripeSub.id, {
      items: [
        {
          id: stripeSub.items.data[0].id,
          price: plan.priceId, 
        },
      ],
      proration_behavior: "create_prorations",
    });

    res.json({
      message: "Upgrade initiated successfully",
    });
  } catch (err) {
    console.error("Upgrade error:", err);
    res.status(500).json({ error: err.message });
  }

// try {
//   const userId = req.user.id; 
//   const { planKey } = req.body; 

  
//   const subDoc = await Subscription.findOne({
//     userId,
//     status: { $in: ["active", "trialing"] },
//   });

//   if (!subDoc) {
//     return res.status(404).json({
//       msg: "No active subscription found",
//     });
//   }

//   if (subDoc.status !== "canceled") {
//     await stripe.subscriptions.cancel(subDoc.subscriptionId, {
//       invoice_now: false,
//       prorate: false,
//     });
//   }

//   // Get new plan details
//   const newPlan = await Plan.findOne({
//     key: planKey,
//     active: true,
//   });

//   if (!newPlan) {
//     return res.status(404).json({
//       msg: "Plan not found",
//     });
//   }

//   // Create Checkout Session for UPGRADE
//   const session = await stripe.checkout.sessions.create({
//     mode: "subscription",

//     customer: subDoc.customerId, 

//     line_items: [
//       {
//         price: newPlan.priceId, 
//         quantity: 1,
//       },
//     ],

//     metadata: {
//       userId,
//       planKey: newPlan.key,
//     },

//     success_url: "https://stripe.com/success",
//     cancel_url: "https://stripe.com/cancel",
//   });

  
//   res.json({
//     url: session.url,
//   });
// } catch (err) {
//   console.error("Upgrade error:", err);
//   res.status(500).json({
//     msg: "Upgrade failed",
//   });
// }
};

module.exports = upgradeSubscription;

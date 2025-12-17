const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const Subscription = require("../Models/subscription.model")
const Plan = require("../Models/plans.model")


const subscriptionWebhook = async (req, res) => {
  const sig = req.headers["stripe-signature"];

    let event;

    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET
      );
    } catch (err) {
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // --------- HANDLE EVENTS ----------
    switch (event.type) {
      case "checkout.session.completed":
        const session = event.data.object;

        const subscriptionId = session.subscription;

        const sub = await stripe.subscriptions.retrieve(subscriptionId);
        console.log("end date=", sub.expires_at);

        await Subscription.findOneAndUpdate(
          { userId: session.metadata.userId },
          {
            userId: session.metadata.userId,
            customerId: session.customer,
            subscriptionId: subscriptionId,
            email: session.customer_details?.email,
            priceId: session.metadata.priceId,
            planKey: session.metadata.planKey,
            status: sub.status,
            plan_start: new Date(sub.created * 1000),
            // plan_end: new Date(sub.expires_at * 1000),
          },
          { upsert: true, new: true }
        );

        console.log("Subscription Created");

        break;

      case "customer.subscription.updated": {
        const sub = event.data.object;

        const priceId = sub.items.data[0].price.id;
        const plan = await Plan.findOne({ priceId });

        if (!plan) {
          console.error("Plan not found for priceId:", priceId);
          break;
        }

        await Subscription.findOneAndUpdate(
          { subscriptionId: sub.id },
          {
            planKey: plan.key,
            priceId: plan.priceId,
            productId: plan.productId,
            status: sub.status,
            planChangedAt: new Date(),

            plan_start: new Date(sub.created * 1000),
            // plan_end : new Date(sub.current_period_end * 1000),
          }
        );

        console.log("Subscription updated");
        break;
      }

      case "invoice.payment_succeeded":
        console.log("Invoice payment succeeded");
        break;

      case "customer.subscription.deleted":
        console.log("Subscription cancelled");
        break;

      default:
        console.log(`Unhandled event type`);
    }

    res.json({ received: true });
};

module.exports = subscriptionWebhook;
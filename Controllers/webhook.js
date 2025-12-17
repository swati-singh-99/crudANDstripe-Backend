const stripe = require("../config/stripe");
const Order = require("../Models/order.model");

const paymentwebhook = async (req,  res)  => {
    const stripesig = req.headers["stripe-signature"];
    console.log("signature:", stripesig)
    let event;

    try{
        event = stripe.webhooks.constructEvent(
            req.body,
            stripesig,
            process.env.STRIPE_WEBHOOK_SECRET
        )
    }catch(err) {
        return res.status(400).send(`Webhook Error: ${err.message}`);
    }
    //event handling

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object;

      console.log("Payment confirmed:", session.id);

      const existOrder = await Order.findOne({ sessionId: session.id });

      try {
        if (!existOrder) {
          const newOrder = await Order.create({
            sessionId: session.id,
            customerEmail: session.customer_details?.email,
            amountTotal: session.amount_total,
            currency: session.currency,
            paymentStatus: session.status,
            productName: session.metadata?.productName || null,
          });

          console.log("order:", newOrder);
        }
      } catch (err) {
        return res.status(400).send(`Order is not created`);
      }
      break;
    }

    case "invoice.payment_succeeded": {
      const invoice = event.data.object;
      console.log("Invoice payment succeeded:", invoice.id);
      break;
    }

    case "invoice.payment_failed": {
      const invoice = event.data.object;
      console.log("Invoice payment failed:", invoice.id);
      break;
    }

    case "customer.subscription.created": {
      const subscription = event.data.object;
      console.log("Subscription created:", subscription.id);
      break;
    }

    case "customer.subscription.updated": {
      const subscription = event.data.object;
      console.log("Subscription updated:", subscription.id);
      break;
    }

    case "customer.subscription.deleted": {
      const subscription = event.data.object;
      console.log("Subscription canceled:", subscription.id);
      break;
    }

    default:
      console.log(`Unhandled event type ${event.type}`);
  }

    return res.status(200).send(`Payment Confirmed`);
}

module.exports = paymentwebhook;
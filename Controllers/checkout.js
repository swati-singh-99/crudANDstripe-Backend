const stripe = require("../config/stripe")

const checkoutSession = async (req, res) => {
    try {
      const { productName, amount } = req.body;

      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        payment_method_types: ["card"],

        line_items: [
          {
            price_data: {
              currency: "usd",
              product_data: { name: productName },
              unit_amount: amount * 100,
            },
            quantity: 1,
          },
        ],

        metadata: {
         productName: productName,
        },

        success_url: "https://stripe.com/success",
        cancel_url: "https://stripe.com/cancel",
      });

      res.json({ url: session.url });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }

};

module.exports = checkoutSession;
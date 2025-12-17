const stripe = require("../config/stripe");

const stripeProducts = async (req, res) => {
  try {
    const {name} = req.body;
    const product = await stripe.products.create({
      name: name,
    });

    res.json({ msg: "Producuct created", product });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = stripeProducts;

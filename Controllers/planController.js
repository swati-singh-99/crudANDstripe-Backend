const Plan = require("../Models/plans.model");

const seedPlans = async (req, res) => {
  try {

    const { key, amount, name, interval, priceId, productId } = req.body;
    
      await Plan.findOneAndUpdate(
        { key: key }, 
        {
          name: name,
          amount: amount,
          interval:interval,
          priceId: priceId,
          productId: productId,
          active: true,
        },
        { upsert: true, new: true } 
      );

    return res.json({
      message: "Plans stored/updated successfully",
    });
  } catch (err) {
    console.error("Seed plans error:", err);
    return res.status(500).json({ error: err.message });
  }
};

module.exports = seedPlans;

const express = require("express");
const router = express();

const  checkoutSession  = require("../Controllers/checkout");
const createSubscription = require("../Controllers/createSubscription");
const createFreeTrial = require("../Controllers/createFreeTrial");
const { verify } = require("../Middelwares/auth.middleware");
const seedPlans = require("../Controllers/planController");
const upgradeSubscription = require("../Controllers/upgradeSubscription");

router.post("/pyament", checkoutSession);
router.post("/subscription", verify, createSubscription);
router.post("/freetrial", verify, createFreeTrial);
router.post("/plan", seedPlans);
router.post("/upgradeSub", verify, upgradeSubscription);
module.exports = router;

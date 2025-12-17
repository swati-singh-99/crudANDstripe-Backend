const express = require("express");
const router = express();
const paymentwebhook = require("../Controllers/webhook");
const subscriptionWebhook = require("../Controllers/subscriptionWebhook");

router.post(
  "/paymentwebhook",
  express.raw({ type: "application/json" }),
  paymentwebhook
);
router.post(
  "/subscriptionwebhook",
  express.raw({ type: "application/json" }),
  subscriptionWebhook
);

module.exports = router;

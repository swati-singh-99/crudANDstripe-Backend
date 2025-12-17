const express = require("express");
const router = express();
const {generateProducts,
    getProducts,
    getonlyProduct,
    updateProducts,
    deleteProducts} = require("../Controllers/product");
const stripeProducts = require("../Controllers/stripeProducts");

router.post("/generateProducts", generateProducts);
router.get("/getProducts", getProducts);
router.get("/getonlyProduct/:id", getonlyProduct);
router.put("/updateProducts/:id", updateProducts);
router.delete("/deleteProducts/:id", deleteProducts);
router.post("/createStripeProduct", stripeProducts);

module.exports = router;
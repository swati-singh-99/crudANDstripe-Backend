const express = require("express");
const mongoose = require("mongoose");
const productRoutes = require("./Routes/product.routes");
const userRoutes = require("./Routes/user.route");
const paymentRoutes = require("./Routes/payment.route");
const webhookRoutes = require("./Routes/webhook.route");

const app = express();
require("dotenv").config();

app.use("/api/v1", webhookRoutes);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use("/api/v1/products", productRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/", paymentRoutes);

app.listen(process.env.port, () => {
       console.log("Server started successfully!");
});

mongoose
  .connect(process.env.dburi)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("DB connection error:", err));

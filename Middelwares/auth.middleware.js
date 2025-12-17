const jwt = require("jsonwebtoken");
const Users = require("../Models/user.model");
const OTP = require("../Models/otp.model")

const verify = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
console.log(token)
    if (!token) {
      return res.status(400).json({
        msg: "No token",
      });
    }

    const decode = await jwt.verify(token, process.env.jwt_secret);
  
    const user = await Users.findById(decode.id);
    if (!user) {
      return res.status(400).json({
        msg: "User is not authorized",
      });
    }

    req.user = user;
    console.log("user=", req.user)

    next();
  } catch (err) {
    return res.status(400).json({
      msg: "No verification",
      err,
    });
  }
};

const adminAuthorized = async (req, res, next) => {
  try {
    const user = req.user;
    if (user.role !== "admin") {
      return res.status(400).json({
        msg: "The user is not admin",
      });
    }

    next();
  } catch (err) {
    return res.status(400).json({
      msg: err,
    });
  }
};

const verifyOTP = async (req, res) => {
  const { email, otp } = req.body;

  const record = await OTP.findOne({ email, otp });

  if (!record) {
    return res.status(400).json({ msg: "Invalid or expired OTP" });
  }

  await OTP.deleteOne({ _id: record._id });

  res.json({ msg: "OTP verified successfully" });
};

module.exports = { verify, adminAuthorized, verifyOTP };

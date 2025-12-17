const { body } = require("express-validator");

const registerValidator = [
  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format"),

  body("password")
    .notEmpty()
    .withMessage("Email is required")
    .isLength(3)
    .withMessage("Password must be 3 character long"),
];

const loginValidator = [
  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format"),

  body("password")
    .notEmpty()
    .withMessage("Email is required")
    .isLength(6)
    .withMessage("Password must be 3 character long"),
];

module.exports = { registerValidator, loginValidator };

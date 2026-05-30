const express = require("express");
const { body } = require("express-validator");

const { requestOTP, verifyOTP } = require("../controllers/authController");

const router = express.Router();

router.post(
  "/request-otp",
  [body("email").isEmail().withMessage("Valid email is required")],
  requestOTP
);

router.post(
  "/verify-otp",
  [
    body("email").isEmail().withMessage("Valid email is required"),
    body("otp")
      .isLength({ min: 6, max: 6 })
      .withMessage("OTP must be 6 digits")
      .isNumeric()
      .withMessage("OTP must contain only digits"),
  ],
  verifyOTP
);

module.exports = router;

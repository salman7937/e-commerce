const { body } = require("express-validator");

exports.registerValidation = [
  body("name")
    .notEmpty().withMessage("Name is required"),
   

  body("email")
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Enter a valid email"),

  body("password")
    .notEmpty().withMessage("Password is required")
    .isLength({ min: 6 }).withMessage("Password must be at least 6 characters long")
    .matches(/[A-Z]/).withMessage("Password must include at least one uppercase letter")
    .matches(/[a-z]/).withMessage("Password must include at least one lowercase letter")
    .matches(/[0-9]/).withMessage("Password must include at least one number")
    .matches(/[^A-Za-z0-9]/).withMessage("Password must include at least one special character"),
];

exports.verifyOtpValidation = [
  body("email")
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Enter a valid email"),
    body("otp")
    .notEmpty().withMessage("OTP is required")
    .isNumeric().withMessage("OTP must be a number")
    .isLength({ min: 6, max: 6 }).withMessage("OTP must be exactly 6 digits"),
];

exports.resendOtpValidation = [
  body("email")
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Enter a valid email"),
];


exports.loginValidation = [
  body("email")
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Enter a valid email"),
    body("password")
    .notEmpty().withMessage("Password is required")
    .isLength({ min: 6 }).withMessage("Password must be at least 6 characters long")
    .matches(/[A-Z]/).withMessage("Password must include at least one uppercase letter")
    .matches(/[a-z]/).withMessage("Password must include at least one lowercase letter")
    .matches(/[0-9]/).withMessage("Password must include at least one number")
    .matches(/[^A-Za-z0-9]/).withMessage("Password must include at least one special character"),
];
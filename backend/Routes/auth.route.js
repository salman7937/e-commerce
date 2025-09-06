const express = require("express");
const verifyToken = require('../middlewares/auth.middleaware');
const authController = require("../controllers/auth.controller")
const {
  register,
  verifyOtp,
  resendOtp,
  login,
  logout,
  dashboard,
  changeRole,
  tokenVerification
} = require("../controllers/auth.controller");
const { registerValidation } = require("../Validators/auth.validation");
const { validate } = require("../middlewares/validation.middleware");
const { verifyOtpValidation } = require("../Validators/auth.validation");
const { resendOtpValidation } = require("../Validators/auth.validation");
const { loginValidation } = require("../Validators/auth.validation");
const checkRole = require("../middlewares/check.role");

const router = express.Router();

router.post("/register", registerValidation, validate, register);
router.post("/verify-otp", verifyOtpValidation, validate, verifyOtp);
router.post("/resend-otp", resendOtpValidation, validate, resendOtp);
router.post("/login", loginValidation, validate, login);
router.post("/logout", logout);
router.get("/dashboard", verifyToken, authController.dashboard);
router.patch("/change-role", verifyToken,checkRole, changeRole)
router.get("/verify-token",verifyToken,tokenVerification);

module.exports = router;

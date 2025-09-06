const User = require('../models/user.model');
const nodemailer = require('nodemailer');
const crypto = require('crypto');
const { encryptPassword } = require('../services/auth.service');
const{verifyPassword}= require('../services/auth.service');
const{generateJwtToken}=require('../services/auth.service');

require('dotenv').config();

// Email transporter configuration
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
        
    }
});

// Generate 6-digit OTP
const generateOTP = () => crypto.randomInt(100000, 999999).toString();

// Register user and send OTP
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      if (existingUser.isverified) {
        return res.status(400).json({ message: "User already exists" });
      } else {
        // already registered but not verified
        return res.status(400).json({
          message: "Please verify your email using OTP",
          redirectTo: "verify",
          otpExpiresAt: existingUser.otpExpires, // 👈 frontend ko bata do purana expiry
        });
      }
    }

    const hashedPassword = encryptPassword(password);

    const otp = generateOTP();
    const otpExpiresAt = new Date(Date.now() + 2 * 60 * 1000); // 2 minutes

    const user = new User({
      name,
      email,
      password: hashedPassword,
      otp,
      otpExpires: otpExpiresAt,
      role: "user",
      isverified: false,
    });

    await user.save();

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Your OTP Code",
      text: `Your OTP code is: ${otp}`,
    });

    res.status(201).json({
      message: "User registered. OTP sent to email.",
      otpExpiresAt, // 👈 send expiry to frontend
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Verify OTP
exports.verifyOtp = async (req, res) => {
    try {
        const { email, otp } = req.body;

        if (!email || !otp) {
            return res.status(400).json({ message: "Email and OTP are required", success: false });
        }

        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: "User not found" });
        if (user.isverified) return res.status(400).json({ message: "User already verified", success: false });

        if (user.otp !== otp || new Date(user.otpExpires).getTime() < Date.now()) {
            return res.status(400).json({ message: "Invalid or expired OTP", success: false });
        }


        user.isverified = true;
        user.otp = undefined;
        user.otpExpires = undefined;
        await user.save();

        const jwtToken = await generateJwtToken(user._id, user.role)

        res.cookie("authToken", jwtToken, {
          httpOnly: true,
          secure: false,
          sameSite: "lax",
          maxAge: 7*24 * 60 * 60 * 1000
        });

        res.json({
            message: "OTP verified successfully",
            success: true
        });

    } catch (error) {
        console.error("OTP verification error:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

// Resend OTP
exports.resendOtp = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });
    if (user.isverified) return res.status(400).json({ message: "User already verified" });

    // Check if old OTP still valid
    if (new Date(user.otpExpires).getTime() > Date.now()) {
      return res.json({
        message: "OTP already sent. Please wait until it expires.",
        otpExpiresAt: user.otpExpires, // 👈 frontend ko purana expiry bhej do
      });
    }

    // Generate new OTP if expired
    const otp = generateOTP();
    const otpExpiresAt = new Date(Date.now() + 2 * 60 * 1000); // 2 minutes

    user.otp = otp;
    user.otpExpires = otpExpiresAt;
    await user.save();

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Your OTP Code",
      text: `Your new OTP code is: ${otp}`,
    });

    res.json({
      message: "OTP resent to email.",
      otpExpiresAt, // 👈 frontend ko new expiry bhej do
    });
  } catch (error) {
    console.error("Resend OTP error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Login user
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const isTruePassword = await verifyPassword(password, user.password);
    if (!isTruePassword) {
      return res.status(400).json({ message: "Incorrect password" });
    }

    if (!user.isverified) {
      return res.status(400).json({ message: "Email not verified. Please verify OTP." });
    }

    const jwtToken = await generateJwtToken(user._id, user.role);

    // Set JWT as cookie
    res.cookie("authToken", jwtToken, {
      httpOnly: true,
      secure: false, // true in production
      sameSite: "lax",
      maxAge: 7*24 * 60 * 60 * 1000 // 7 day
    });
    res.json({
      message: "Login successful",
      success: true,
      token:jwtToken
    });

  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};



// Logout
exports.logout = (req, res) => {
  res.clearCookie("authToken", {
    httpOnly: true,
    secure: false,
    sameSite: "strict"
  });
  res.json({ message: "Logged out" });
};


exports.dashboard = async (req, res) => {
  const user = await User.findById(req.user.userId);
  if (!user) return res.status(404).json({ message: "User not found" });

  res.json({ message: `Welcome to the dashboard, ${user.name}` });
};

exports.changeRole = async (req, res) => {
  const { email, newRole } = req.body;


  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ message: "User not found" });

  user.role = newRole;
  await user.save();

  res.json({ message: `Role updated to ${newRole}` });
};

exports.tokenVerification = async (req, res) => {
  if (!req.user) {
    return res.status(401).json({ message: "Not logged in" });
  }
  return res.json({ loggedIn: true, user: req.user });
};
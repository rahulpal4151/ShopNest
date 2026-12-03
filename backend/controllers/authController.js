  const User = require("../models/User");
  const generateToken = require("../utils/generateToken");
  const sendEmail = require("../utils/sendEmail");
  const bcrypt = require("bcryptjs");

  // ====================================================
  // REGISTER USER
  // ====================================================
exports.registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    const normalizedEmail = String(email).trim().toLowerCase();

    if (!normalizedEmail || String(password).trim().length < 6) {
      return res.status(400).json({
        success: false,
        message: "Valid email and password of at least 6 characters are required",
      });
    }

    const userExists = await User.findOne({ email: normalizedEmail });

    if (userExists) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // 1. PEHLE OTP aur Expiry banayein
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes validity

    // 2. PHIR User create karein (Ab otp aur otpExpires defined hain)
    const user = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      password: hashedPassword,
      otp,
      otpExpires,
      isVerified: false,
    });

    if (user) {
      const text = `Hi ${name}!, You have recently visited our website and entered your email.
Please use the following one-time-password (OTP):
Your OTP is : ${otp}
Thanks`;

      try {
        await sendEmail(
          user.email,
          "Welcome to ShopNest - Your OTP for registration",
          text
        );
      } catch (mailError) {
        console.log("Email sending failed:", mailError.message);
      }

      // Token verifyOTP ke baad milega, yahan sirf success response bhejein
      return res.status(201).json({
        success: true,
        message: "OTP sent to email. Please verify.",
      });
    } else {
      return res.status(400).json({ success: false, message: "Invalid user data" });
    }
    
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


  exports.verifyOTP = async (req, res) => {
    const { email, otp } = req.body;

    try {
      const normalizedEmail = String(email || '').trim().toLowerCase();
      const user = await User.findOne({ email: normalizedEmail });

      if (!user) {
        return res.status(404).json({ success: false, message: "User not found" });
      }

      if (String(user.otp).trim() !== String(otp).trim()) {
        return res.status(400).json({ success: false, message: "Invalid OTP" });
      }

      if (user.otpExpires && new Date(user.otpExpires) < new Date()) {
        return res.status(400).json({ success: false, message: "OTP has expired" });
      }

      user.isVerified = true;
      user.otp = undefined;
      user.otpExpires = undefined;
      await user.save();

      return res.status(200).json({
        success: true,
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
        message: "Email verified successfully!"
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  };

  // ====================================================
  // LOGIN USER
  // ====================================================
  exports.loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
      const normalizedEmail = String(email || '').trim().toLowerCase();
      const user = await User.findOne({ email: normalizedEmail });

      if (!user) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      if (!user.isVerified) {
        return res.status(403).json({ message: "Please verify your email before logging in" });
      }

      const isMatch = await bcrypt.compare(password, user.password);

      if (isMatch) {
        return res.json({
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          token: generateToken(user._id),
        });
      }

      return res.status(401).json({ message: "Invalid email or password" });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };

  // ====================================================
  // GET All Users (Admin)
  // ====================================================
  exports.getUsers = async (req, res) => {
    try {
      const users = await User.find({}).select("-password");
      return res.json(users);
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };
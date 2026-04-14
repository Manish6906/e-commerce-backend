const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


// ================= NORMAL SIGNUP =================
exports.signup = async (req, res) => {
  const { name, email, password } = req.body;

  const userExist = await User.findOne({ email });
  if (userExist) return res.status(400).json({ msg: "User already exists" });

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    provider: "local"
  });

  res.json({ msg: "User registered", user });
};


// ================= NORMAL LOGIN =================
exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ msg: "User not found" });

  // ❌ Google user trying normal login
  if (user.provider === "google") {
    return res.status(400).json({
      msg: "Please login with Google",
    });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ msg: "Invalid password" });

  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.json({ token, user });
};


// ================= GOOGLE SIGNUP =================
exports.googleSignup = async (req, res) => {
  const { name, email, photo } = req.body;

  try {
    const userExist = await User.findOne({ email });

    if (userExist) {
      return res.status(400).json({
        msg: "User already exists, please login",
      });
    }

    const user = await User.create({
      name,
      email,
      password: null,
      photo,
      provider: "google",
    });

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      msg: "Google signup successful",
      token,
      user,
    });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};


// ================= GOOGLE LOGIN =================
exports.googleLogin = async (req, res) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        msg: "User not registered. Please signup first.",
      });
    }

    if (user.provider !== "google") {
      return res.status(400).json({
        msg: "Please login with email & password",
      });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      msg: "Google login successful",
      token,
      user,
    });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};
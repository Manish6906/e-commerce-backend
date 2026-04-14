const express = require("express");
const { signup, login ,googleSignup ,googleLogin } = require("../controllers/authController");

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/google/signup", googleSignup);
router.post("/google/login", googleLogin);

module.exports = router;
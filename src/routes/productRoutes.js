const express = require("express");
const {
  addProduct,
  getProducts,
  getSingleProduct,
} = require("../controllers/productController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// 🔐 Protected route (login required)
router.post("/add", authMiddleware, addProduct);

// 🔐 Optional: agar chaho to sab protect kar do
router.get("/", authMiddleware, getProducts);
router.get("/:id", authMiddleware, getSingleProduct);

module.exports = router;
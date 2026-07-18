const express = require("express");
const router = express.Router();

const {
  addToCart,
  getCart,
  updateCart,
  removeFromCart,
} = require("../controllers/cartController");

const { protect } = require("../middleware/authMiddleware");

// Add to cart
router.post("/", protect, addToCart);

// View cart
router.get("/", protect, getCart);

router.put("/:bookId", protect, updateCart);

router.delete("/:bookId", protect, removeFromCart);

module.exports = router;
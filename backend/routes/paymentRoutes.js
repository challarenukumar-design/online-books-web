const express = require("express");
const router = express.Router();
console.log("Payment routes loaded");

const {
  makePayment,
  getPayment,
  getPayments,
} = require("../controllers/paymentController");

const { protect } = require("../middleware/authMiddleware");
router.get("/test", (req, res) => {
  res.json({ message: "Payment route works" });
});

router.post("/", protect, makePayment);
router.get("/", protect, getPayments);
router.get("/:id", protect, getPayment);

module.exports = router;
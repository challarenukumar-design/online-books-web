const Payment = require("../models/Payment");
const Order = require("../models/Order");

// Make Payment
const makePayment = async (req, res) => {
  try {
    const { orderId, paymentMethod } = req.body;

    // Find order
    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // Prevent duplicate payment
    const existingPayment = await Payment.findOne({
      order: order._id,
      paymentStatus: "Success",
    });

    if (existingPayment) {
      return res.status(400).json({
        success: false,
        message: "Payment already completed for this order",
      });
    }

    // Generate Transaction ID
    const transactionId = "TXN" + Date.now();

    // Create payment
    const payment = await Payment.create({
      user: req.user._id,
      order: order._id,
      paymentMethod,
      transactionId,
      amount: order.totalAmount,
      paymentStatus: "Success",
    });

    // Update order status
    order.status = "Paid";
    await order.save();

    res.status(201).json({
      success: true,
      message: "Payment Successful",
      data: payment,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all payments of logged-in user
const getPayments = async (req, res) => {
  try {
    const payments = await Payment.find({
      user: req.user._id,
    })
      .populate("order")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: payments.length,
      data: payments,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get single payment by ID
const getPayment = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id)
      .populate("order");

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment not found",
      });
    }

    res.status(200).json({
      success: true,
      data: payment,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  makePayment,
  getPayments,
  getPayment,
};
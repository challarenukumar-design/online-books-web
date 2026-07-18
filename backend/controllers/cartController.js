const Cart = require("../models/Cart");
const Book = require("../models/Book");

// Add book to cart
const addToCart = async (req, res) => {
  try {
    const { bookId, quantity } = req.body;

    // Check if book exists
    const book = await Book.findById(bookId);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    // Check if book already exists in user's cart
    let cartItem = await Cart.findOne({
      user: req.user._id,
      book: bookId,
    });

    if (cartItem) {
      cartItem.quantity += quantity || 1;
      await cartItem.save();
    } else {
      cartItem = await Cart.create({
        user: req.user._id,
        book: bookId,
        quantity: quantity || 1,
      });
    }

    res.status(201).json({
      success: true,
      message: "Book added to cart",
      data: cartItem,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get logged-in user's cart
const getCart = async (req, res) => {
  try {
    const cart = await Cart.find({ user: req.user._id })
      .populate("book");

    res.status(200).json({
      success: true,
      count: cart.length,
      data: cart,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update cart quantity
const updateCart = async (req, res) => {
  try {
    const { quantity } = req.body;

    const cartItem = await Cart.findOneAndUpdate(
      {
        user: req.user._id,
        book: req.params.bookId,
      },
      { quantity },
      { new: true }
    ).populate("book");

    if (!cartItem) {
      return res.status(404).json({
        success: false,
        message: "Cart item not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Cart updated successfully",
      data: cartItem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Remove item from cart
const removeFromCart = async (req, res) => {
  try {
    const cartItem = await Cart.findOneAndDelete({
      user: req.user._id,
      book: req.params.bookId,
    });

    if (!cartItem) {
      return res.status(404).json({
        success: false,
        message: "Cart item not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Book removed from cart",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  addToCart,
  getCart,
  updateCart,
  removeFromCart,
};
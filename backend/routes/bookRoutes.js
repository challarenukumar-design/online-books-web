const express = require("express");
const router = express.Router();

const {
  addBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
} = require("../controllers/bookController");

// Add a new book
router.post("/", addBook);

// Get all books
router.get("/", getBooks);

router.get("/:id", getBookById);


router.put("/:id", updateBook);

router.delete("/:id", deleteBook);

module.exports = router;
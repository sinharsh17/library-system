const express = require("express");
const router = express.Router();
const db = require("../db");

// Get all books
router.get("/", (req, res) => {
  db.query("SELECT * FROM books", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// Add new book
router.post("/", (req, res) => {
  const { bookname, author } = req.body;
  db.query(
    "INSERT INTO books (bookname, author) VALUES (?, ?)",
    [bookname, author],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "✅ Book added", bookId: result.insertId });
    }
  );
});

module.exports = router;

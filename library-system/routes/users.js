const express = require("express");
const router = express.Router();
const db = require("../db");

// Get all users
router.get("/", (req, res) => {
  db.query("SELECT * FROM user", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// Add new user
router.post("/", (req, res) => {
  const { username, firstname, lastname, address, city, phno } = req.body;
  db.query(
    "INSERT INTO user (username, firstname, lastname, address, city, phno) VALUES (?, ?, ?, ?, ?, ?)",
    [username, firstname, lastname, address, city, phno],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "✅ User added", userId: result.insertId });
    }
  );
});

module.exports = router;

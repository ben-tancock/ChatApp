// backend/routes/users.js
const express = require("express");
const router = express.Router();
const db = require("../db");

// Fetch all users from USRMST table
router.get("/", (req, res) => {
  db.query("SELECT * FROM USRMST", (err, results) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(results);
    }
  });
});

module.exports = router;

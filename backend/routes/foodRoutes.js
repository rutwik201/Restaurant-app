const express = require("express");
const router = express.Router();
const { getFoods, addFood } = require("../controllers/foodController");
const authMiddleware = require("../middleware/authMiddleware");

// 🔐 Protect routes
router.get("/", authMiddleware, getFoods);
router.post("/", authMiddleware, addFood);

module.exports = router;
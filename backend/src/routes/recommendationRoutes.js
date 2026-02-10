const express = require("express");
const router = express.Router();
const recommendationController = require("../controllers/recommendationController");
const { authMiddleware } = require("../middlewares/authMiddleware");

// Personalized recommendations (requires auth)
router.get("/", authMiddleware, recommendationController.getRecommendations);

// Trending (public)
router.get("/trending", recommendationController.getTrending);

// Top rated (public)
router.get("/top-rated", recommendationController.getTopRated);

module.exports = router;

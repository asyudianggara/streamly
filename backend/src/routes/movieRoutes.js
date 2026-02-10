const express = require("express");
const router = express.Router();
const movieController = require("../controllers/movieController");
const {
  authMiddleware,
  roleMiddleware,
} = require("../middlewares/authMiddleware");

// Public routes
router.get("/", movieController.getAllMovies);
router.get("/genres", movieController.getGenres);
router.get("/trending", movieController.getTrendingMovies);
router.get("/top-rated", movieController.getTopRatedMovies);
router.get("/search", movieController.searchMovies);
router.get("/genre/:genre", movieController.getMoviesByGenre);
router.get("/:id", movieController.getMovieById);

// Admin only routes
router.post("/", authMiddleware, movieController.createMovie);
router.put("/:id/views", movieController.incrementViews);

module.exports = router;

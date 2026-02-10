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
router.get("/genre/:genre", movieController.getMoviesByGenre);
router.get("/:id", movieController.getMovieById);

// Admin only routes (future: implement admin role check)
router.post("/", movieController.createMovie);
router.put("/:id", movieController.updateMovie);
router.delete("/:id", movieController.deleteMovie);

module.exports = router;

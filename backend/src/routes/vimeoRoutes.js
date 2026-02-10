const express = require("express");
const router = express.Router();
const vimeoService = require("../services/vimeoService");
const {
  authMiddleware,
  roleMiddleware,
} = require("../middlewares/authMiddleware");
const Movie = require("../models/Movie");

// Get video embed info (authenticated users only)
router.get("/video/:videoId/embed", authMiddleware, async (req, res) => {
  try {
    const { videoId } = req.params;
    const movie = await Movie.findOne({ vimeoVideoId: videoId });

    if (!movie) {
      return res.status(404).json({ error: "Movie not found" });
    }

    // Check if user has access (free/premium)
    if (movie.isPremium && req.user.role !== "premium") {
      return res
        .status(403)
        .json({ error: "Premium content requires premium subscription" });
    }

    const embedCode = vimeoService.getEmbedCode(videoId, {
      autoplay: true,
      title: true,
      byline: false,
      portrait: false,
    });

    res.json({
      videoId,
      embedCode,
      movieInfo: {
        id: movie._id,
        title: movie.title,
        duration: movie.duration,
        description: movie.description,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get video URL
router.get("/video/:videoId/url", authMiddleware, async (req, res) => {
  try {
    const { videoId } = req.params;
    const movie = await Movie.findOne({ vimeoVideoId: videoId });

    if (!movie) {
      return res.status(404).json({ error: "Movie not found" });
    }

    if (movie.isPremium && req.user.role !== "premium") {
      return res
        .status(403)
        .json({ error: "Premium content requires premium subscription" });
    }

    res.json({
      videoId,
      videoUrl: vimeoService.getVideoUrl(videoId),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

const WatchHistory = require("../models/WatchHistory");
const Movie = require("../models/Movie");

// Save or update watch progress
const saveWatchProgress = async (req, res) => {
  try {
    const { movieId, currentTime, isCompleted } = req.body;
    const userId = req.user.userId;

    if (!movieId || currentTime === undefined) {
      return res
        .status(400)
        .json({ error: "movieId and currentTime are required" });
    }

    // Check if movie exists
    const movie = await Movie.findById(movieId);
    if (!movie) {
      return res.status(404).json({ error: "Movie not found" });
    }

    let watchHistory = await WatchHistory.findOne({ userId, movieId });

    if (watchHistory) {
      watchHistory.currentTime = currentTime;
      watchHistory.isCompleted = isCompleted || false;
      watchHistory.watchedAt = Date.now();
    } else {
      watchHistory = new WatchHistory({
        userId,
        movieId,
        currentTime,
        isCompleted: isCompleted || false,
      });
    }

    await watchHistory.save();

    res.json({
      message: "Watch progress saved",
      watchHistory,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get watch progress for a movie
const getWatchProgress = async (req, res) => {
  try {
    const { movieId } = req.params;
    const userId = req.user.userId;

    const watchHistory = await WatchHistory.findOne({ userId, movieId });

    if (!watchHistory) {
      return res.json({ currentTime: 0, isCompleted: false });
    }

    res.json(watchHistory);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get watch history (all movies watched by user)
const getWatchHistory = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { limit = 10, page = 1 } = req.query;
    const skip = (page - 1) * limit;

    const watchHistory = await WatchHistory.find({ userId })
      .populate("movieId", "title thumbnailUrl genre releaseYear")
      .sort({ watchedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await WatchHistory.countDocuments({ userId });

    res.json({
      data: watchHistory,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  saveWatchProgress,
  getWatchProgress,
  getWatchHistory,
};

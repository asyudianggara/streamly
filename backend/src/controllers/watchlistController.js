const Watchlist = require("../models/Watchlist");
const Movie = require("../models/Movie");

// Add to watchlist
const addToWatchlist = async (req, res) => {
  try {
    const { movieId } = req.body;
    const userId = req.user.userId;

    if (!movieId) {
      return res.status(400).json({ error: "movieId is required" });
    }

    // Check if movie exists
    const movie = await Movie.findById(movieId);
    if (!movie) {
      return res.status(404).json({ error: "Movie not found" });
    }

    // Check if already in watchlist
    const existingWatchlist = await Watchlist.findOne({ userId, movieId });
    if (existingWatchlist) {
      return res.status(400).json({ error: "Movie already in watchlist" });
    }

    const watchlist = new Watchlist({
      userId,
      movieId,
    });

    await watchlist.save();

    res.status(201).json({
      message: "Movie added to watchlist",
      watchlist,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Remove from watchlist
const removeFromWatchlist = async (req, res) => {
  try {
    const { movieId } = req.params;
    const userId = req.user.userId;

    const watchlist = await Watchlist.findOneAndDelete({ userId, movieId });

    if (!watchlist) {
      return res.status(404).json({ error: "Movie not in watchlist" });
    }

    res.json({ message: "Movie removed from watchlist" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all watchlist items
const getWatchlist = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { limit = 10, page = 1 } = req.query;
    const skip = (page - 1) * limit;

    const watchlist = await Watchlist.find({ userId })
      .populate(
        "movieId",
        "title thumbnailUrl genre releaseYear duration rating",
      )
      .sort({ addedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Watchlist.countDocuments({ userId });

    res.json({
      data: watchlist,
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

// Check if movie is in watchlist
const isInWatchlist = async (req, res) => {
  try {
    const { movieId } = req.params;
    const userId = req.user.userId;

    const watchlist = await Watchlist.findOne({ userId, movieId });

    res.json({ isInWatchlist: !!watchlist });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  addToWatchlist,
  removeFromWatchlist,
  getWatchlist,
  isInWatchlist,
};

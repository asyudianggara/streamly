const Movie = require("../models/Movie");
const WatchHistory = require("../models/WatchHistory");

// Get personalized recommendations berdasarkan genre dan watch history
const getRecommendations = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { limit = 10 } = req.query;

    // Dapatkan watch history user
    const watchHistory = await WatchHistory.find({ userId }).populate(
      "movieId",
      "genre",
    );

    if (watchHistory.length === 0) {
      // Jika tidak ada history, return popular movies
      const popularMovies = await Movie.find({ isActive: true })
        .sort({ views: -1, rating: -1 })
        .limit(parseInt(limit));

      return res.json({
        type: "popular",
        data: popularMovies,
      });
    }

    // Extract genres dari watch history
    const genresWatched = new Set();
    watchHistory.forEach((history) => {
      if (history.movieId && history.movieId.genre) {
        history.movieId.genre.forEach((g) => genresWatched.add(g));
      }
    });

    const genresList = Array.from(genresWatched);

    if (genresList.length === 0) {
      // Fallback ke popular movies
      const popularMovies = await Movie.find({ isActive: true })
        .sort({ views: -1, rating: -1 })
        .limit(parseInt(limit));

      return res.json({
        type: "popular",
        data: popularMovies,
      });
    }

    // Get movies dengan genre yang sudah ditonton
    const recommendations = await Movie.find({
      isActive: true,
      genre: { $in: genresList },
      _id: { $nin: watchHistory.map((h) => h.movieId) }, // Exclude sudah ditonton
    })
      .sort({ rating: -1, views: -1 })
      .limit(parseInt(limit));

    res.json({
      type: "based_on_genres",
      genres: genresList,
      data: recommendations,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get trending movies (based on views)
const getTrending = async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    const trendingMovies = await Movie.find({ isActive: true })
      .sort({ views: -1 })
      .limit(parseInt(limit));

    res.json({
      type: "trending",
      data: trendingMovies,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get top rated movies
const getTopRated = async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    const topRatedMovies = await Movie.find({
      isActive: true,
      rating: { $gt: 0 },
    })
      .sort({ rating: -1, totalRatings: -1 })
      .limit(parseInt(limit));

    res.json({
      type: "top_rated",
      data: topRatedMovies,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getRecommendations,
  getTrending,
  getTopRated,
};

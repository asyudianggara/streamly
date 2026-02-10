const Movie = require("../models/Movie");

// Get all movies with pagination and filtering
const getAllMovies = async (req, res) => {
  try {
    const { page = 1, limit = 10, genre, search, isPremium } = req.query;
    const skip = (page - 1) * limit;

    let filter = { isActive: true };

    if (genre) {
      filter.genre = { $in: genre.split(",") };
    }

    if (search) {
      filter.$text = { $search: search };
    }

    if (isPremium !== undefined) {
      filter.isPremium = isPremium === "true";
    }

    const movies = await Movie.find(filter)
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Movie.countDocuments(filter);

    res.json({
      data: movies,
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

// Get movie by ID
const getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ error: "Movie not found" });
    }

    // Increment views
    movie.views += 1;
    await movie.save();

    res.json(movie);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get movies by genre
const getMoviesByGenre = async (req, res) => {
  try {
    const { genre } = req.params;
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const movies = await Movie.find({
      genre: genre,
      isActive: true,
    })
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Movie.countDocuments({
      genre: genre,
      isActive: true,
    });

    res.json({
      data: movies,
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

// Create movie (Admin only)
const createMovie = async (req, res) => {
  try {
    const {
      title,
      description,
      genre,
      duration,
      releaseYear,
      vimeoVideoId,
      thumbnailUrl,
      posterUrl,
      director,
      cast,
      rating,
      isPremium,
    } = req.body;

    const movie = new Movie({
      title,
      description,
      genre: Array.isArray(genre) ? genre : [genre],
      duration,
      releaseYear,
      vimeoVideoId,
      thumbnailUrl,
      posterUrl,
      director,
      cast,
      rating,
      isPremium,
    });

    await movie.save();

    res.status(201).json({
      message: "Movie created successfully",
      movie,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update movie (Admin only)
const updateMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const movie = await Movie.findByIdAndUpdate(
      id,
      { ...updates, updatedAt: Date.now() },
      { new: true, runValidators: true },
    );

    if (!movie) {
      return res.status(404).json({ error: "Movie not found" });
    }

    res.json({
      message: "Movie updated successfully",
      movie,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete movie (Admin only)
const deleteMovie = async (req, res) => {
  try {
    const { id } = req.params;

    const movie = await Movie.findByIdAndDelete(id);

    if (!movie) {
      return res.status(404).json({ error: "Movie not found" });
    }

    res.json({ message: "Movie deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get movie genres
const getGenres = async (req, res) => {
  try {
    const genres = [
      "action",
      "comedy",
      "drama",
      "horror",
      "romance",
      "thriller",
      "sci-fi",
      "animation",
      "documentary",
      "indie",
    ];
    res.json({ genres });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllMovies,
  getMovieById,
  getMoviesByGenre,
  createMovie,
  updateMovie,
  deleteMovie,
  getGenres,
};

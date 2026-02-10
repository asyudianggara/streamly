// Movie Controller - MySQL Version
const { query } = require("../utils/db-helper");

// Get All Movies
exports.getAllMovies = async (req, res) => {
  try {
    const movies = await query("SELECT * FROM movies ORDER BY createdAt DESC");
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Movie by ID
exports.getMovieById = async (req, res) => {
  try {
    const { id } = req.params;

    const movies = await query("SELECT * FROM movies WHERE id = ?", [id]);
    if (movies.length === 0) {
      return res.status(404).json({ message: "Movie not found" });
    }

    res.json(movies[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Movies by Genre
exports.getMoviesByGenre = async (req, res) => {
  try {
    const { genre } = req.params;

    const movies = await query(
      "SELECT * FROM movies WHERE genre LIKE ? ORDER BY rating DESC",
      [`%${genre}%`],
    );
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Search Movies
exports.searchMovies = async (req, res) => {
  try {
    const { search } = req.query;

    if (!search || search.length < 2) {
      return res
        .status(400)
        .json({ message: "Search term must be at least 2 characters" });
    }

    const movies = await query(
      "SELECT * FROM movies WHERE MATCH(title, description) AGAINST(? IN BOOLEAN MODE) OR title LIKE ? LIMIT 20",
      [search, `%${search}%`],
    );

    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Trending Movies
exports.getTrendingMovies = async (req, res) => {
  try {
    const movies = await query(
      "SELECT * FROM movies ORDER BY views DESC LIMIT 10",
    );
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Top Rated Movies
exports.getTopRatedMovies = async (req, res) => {
  try {
    const movies = await query(
      "SELECT * FROM movies ORDER BY rating DESC LIMIT 10",
    );
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Genres (Distinct)
exports.getGenres = async (req, res) => {
  try {
    const genres = await query(
      "SELECT DISTINCT genre FROM movies WHERE genre IS NOT NULL AND genre != ''",
    );

    const genreList = genres.map((g) => g.genre).filter((g) => g);
    res.json(genreList);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create Movie (Admin only)
exports.createMovie = async (req, res) => {
  try {
    // Check if admin
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Only admins can create movies" });
    }

    const {
      title,
      description,
      genre,
      duration,
      releaseYear,
      isPremium,
      rating,
    } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title required" });
    }

    await query(
      "INSERT INTO movies (title, description, genre, duration, releaseYear, isPremium, rating) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [
        title,
        description || "",
        genre || "General",
        duration || 0,
        releaseYear || new Date().getFullYear(),
        isPremium || FALSE,
        rating || 0,
      ],
    );

    res.status(201).json({ message: "Movie created successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Increment Views
exports.incrementViews = async (req, res) => {
  try {
    const { id } = req.params;

    await query("UPDATE movies SET views = views + 1 WHERE id = ?", [id]);

    res.json({ message: "Views incremented" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

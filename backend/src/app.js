const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./src/config/database");

// Initialize Express app
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(
  cors({
    origin:
      process.env.NODE_ENV === "production"
        ? "https://your-frontend-domain.com"
        : "http://localhost:3000",
    credentials: true,
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", require("./src/routes/authRoutes"));
app.use("/api/movies", require("./src/routes/movieRoutes"));
app.use("/api/watch-history", require("./src/routes/watchHistoryRoutes"));
app.use("/api/watchlist", require("./src/routes/watchlistRoutes"));
app.use("/api/recommendations", require("./src/routes/recommendationRoutes"));

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Error handler middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: err.message || "Internal Server Error",
    status: err.status || 500,
  });
});

module.exports = app;

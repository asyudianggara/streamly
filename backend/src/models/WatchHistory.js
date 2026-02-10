const mongoose = require("mongoose");

const WatchHistorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    movieId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Movie",
      required: true,
    },
    watchedAt: {
      type: Date,
      default: Date.now,
    },
    currentTime: {
      type: Number, // In seconds
      default: 0,
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

// Index untuk query cepat
WatchHistorySchema.index({ userId: 1, movieId: 1 });
WatchHistorySchema.index({ userId: 1, watchedAt: -1 });

module.exports = mongoose.model("WatchHistory", WatchHistorySchema);

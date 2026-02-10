const mongoose = require("mongoose");

const MovieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Movie title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Movie description is required"],
    },
    genre: {
      type: [String],
      required: true,
      enum: [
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
      ],
    },
    duration: {
      type: Number, // In seconds
      required: true,
    },
    releaseYear: {
      type: Number,
      required: true,
    },
    director: {
      type: String,
      default: "Unknown",
    },
    cast: [String],
    thumbnailUrl: {
      type: String,
      required: true,
    },
    posterUrl: {
      type: String,
    },
    vimeoVideoId: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      min: 0,
      max: 10,
      default: 0,
    },
    totalRatings: {
      type: Number,
      default: 0,
    },
    isPremium: {
      type: Boolean,
      default: false,
    },
    views: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
);

// Index untuk pencarian
MovieSchema.index({ title: "text", description: "text" });
MovieSchema.index({ genre: 1 });
MovieSchema.index({ isPremium: 1 });

module.exports = mongoose.model("Movie", MovieSchema);

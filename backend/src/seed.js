// Backend seed data example
// Anda dapat import script ini di app.js untuk populate database dengan data awal

const seedMovies = [
  {
    title: "The Art of Motion",
    description:
      "An independent film exploring the beauty of movement in everyday life.",
    genre: ["documentary", "indie"],
    duration: 2400, // 40 minutes
    releaseYear: 2023,
    director: "Alex Turner",
    thumbnailUrl: "https://via.placeholder.com/400x600?text=Art+of+Motion",
    posterUrl: "https://via.placeholder.com/800x1200?text=Art+of+Motion",
    vimeoVideoId: "76979871", // Example Vimeo ID
    rating: 8.5,
    totalRatings: 245,
    isPremium: false,
  },
  {
    title: "Digital Dreams",
    description:
      "An experimental sci-fi film about AI consciousness and digital existence.",
    genre: ["sci-fi", "indie"],
    duration: 5400, // 90 minutes
    releaseYear: 2022,
    director: "Maria Chen",
    thumbnailUrl: "https://via.placeholder.com/400x600?text=Digital+Dreams",
    posterUrl: "https://via.placeholder.com/800x1200?text=Digital+Dreams",
    vimeoVideoId: "91399028",
    rating: 7.8,
    totalRatings: 189,
    isPremium: true,
  },
  {
    title: "Canvas of Life",
    description: "A documentary following street artists around the world.",
    genre: ["documentary"],
    duration: 3600, // 60 minutes
    releaseYear: 2023,
    director: "Jordan Lee",
    thumbnailUrl: "https://via.placeholder.com/400x600?text=Canvas+of+Life",
    posterUrl: "https://via.placeholder.com/800x1200?text=Canvas+of+Life",
    vimeoVideoId: "83049506",
    rating: 8.2,
    totalRatings: 312,
    isPremium: false,
  },
  {
    title: "Silent Symphony",
    description:
      "A silent art film celebrating the beauty of classical music visualization.",
    genre: ["animation", "indie"],
    duration: 2700, // 45 minutes
    releaseYear: 2024,
    director: "Sophie Martin",
    thumbnailUrl: "https://via.placeholder.com/400x600?text=Silent+Symphony",
    posterUrl: "https://via.placeholder.com/800x1200?text=Silent+Symphony",
    vimeoVideoId: "129653348",
    rating: 9.1,
    totalRatings: 456,
    isPremium: true,
  },
  {
    title: "The Last Horizon",
    description: "A dramatic journey through landscapes and human emotion.",
    genre: ["drama", "indie"],
    duration: 6300, // 105 minutes
    releaseYear: 2023,
    director: "Carlos Rodriguez",
    thumbnailUrl: "https://via.placeholder.com/400x600?text=Last+Horizon",
    posterUrl: "https://via.placeholder.com/800x1200?text=Last+Horizon",
    vimeoVideoId: "90698028",
    rating: 8.7,
    totalRatings: 234,
    isPremium: false,
  },
];

module.exports = seedMovies;

import api from "./api";

export const watchlistService = {
  addToWatchlist: async (movieId) => {
    const response = await api.post("/watchlist", { movieId });
    return response.data;
  },

  removeFromWatchlist: async (movieId) => {
    const response = await api.delete(`/watchlist/${movieId}`);
    return response.data;
  },

  getWatchlist: async (page = 1, limit = 10) => {
    const response = await api.get("/watchlist", {
      params: { page, limit },
    });
    return response.data;
  },

  isInWatchlist: async (movieId) => {
    const response = await api.get(`/watchlist/check/${movieId}`);
    return response.data.isInWatchlist;
  },
};

export const watchHistoryService = {
  saveWatchProgress: async (movieId, currentTime, isCompleted = false) => {
    const response = await api.post("/watch-history", {
      movieId,
      currentTime,
      isCompleted,
    });
    return response.data;
  },

  getWatchProgress: async (movieId) => {
    const response = await api.get(`/watch-history/${movieId}`);
    return response.data;
  },

  getWatchHistory: async (page = 1, limit = 10) => {
    const response = await api.get("/watch-history", {
      params: { page, limit },
    });
    return response.data;
  },
};

export const recommendationService = {
  getRecommendations: async (limit = 10) => {
    const response = await api.get("/recommendations", { params: { limit } });
    return response.data;
  },

  getTrending: async (limit = 10) => {
    const response = await api.get("/recommendations/trending", {
      params: { limit },
    });
    return response.data;
  },

  getTopRated: async (limit = 10) => {
    const response = await api.get("/recommendations/top-rated", {
      params: { limit },
    });
    return response.data;
  },
};

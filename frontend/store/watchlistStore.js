import { create } from "zustand";

export const useWatchlistStore = create((set) => ({
  watchlist: [],
  isLoading: false,
  error: null,

  setWatchlist: (watchlist) => set({ watchlist }),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),

  addToWatchlist: (item) =>
    set((state) => ({
      watchlist: [item, ...state.watchlist],
    })),

  removeFromWatchlist: (movieId) =>
    set((state) => ({
      watchlist: state.watchlist.filter((item) => item.movieId._id !== movieId),
    })),

  isInWatchlist: (movieId) => (state) => {
    return state.watchlist.some((item) => item.movieId._id === movieId);
  },
}));

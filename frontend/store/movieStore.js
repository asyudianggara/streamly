import { create } from "zustand";

export const useMovieStore = create((set) => ({
  movies: [],
  selectedMovie: null,
  isLoading: false,
  error: null,

  setMovies: (movies) => set({ movies }),
  setSelectedMovie: (movie) => set({ selectedMovie: movie }),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),

  addMovie: (movie) =>
    set((state) => ({
      movies: [movie, ...state.movies],
    })),

  updateMovie: (id, updatedMovie) =>
    set((state) => ({
      movies: state.movies.map((m) => (m._id === id ? updatedMovie : m)),
    })),

  removeMovie: (id) =>
    set((state) => ({
      movies: state.movies.filter((m) => m._id !== id),
    })),
}));

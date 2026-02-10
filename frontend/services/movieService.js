import api from "./api";

export const movieService = {
  getAllMovies: async (page = 1, limit = 10, genre = null, search = null) => {
    const params = { page, limit };
    if (genre) params.genre = genre;
    if (search) params.search = search;

    const response = await api.get("/movies", { params });
    return response.data;
  },

  getMovieById: async (id) => {
    const response = await api.get(`/movies/${id}`);
    return response.data;
  },

  getMoviesByGenre: async (genre, page = 1, limit = 10) => {
    const response = await api.get(`/movies/genre/${genre}`, {
      params: { page, limit },
    });
    return response.data;
  },

  getGenres: async () => {
    const response = await api.get("/movies/genres");
    return response.data.genres;
  },

  createMovie: async (movieData) => {
    const response = await api.post("/movies", movieData);
    return response.data;
  },

  updateMovie: async (id, movieData) => {
    const response = await api.put(`/movies/${id}`, movieData);
    return response.data;
  },

  deleteMovie: async (id) => {
    const response = await api.delete(`/movies/${id}`);
    return response.data;
  },
};

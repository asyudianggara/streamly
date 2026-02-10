"use client";

import { useEffect, useState } from "react";
import { movieService, recommendationService } from "@/services/index";
import MovieGrid from "@/components/MovieGrid";
import Link from "next/link";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [trending, setTrending] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const [moviesData, genresData, trendingData] = await Promise.all([
          movieService.getAllMovies(1, 20),
          movieService.getGenres(),
          recommendationService.getTrending(10),
        ]);

        setMovies(moviesData.data);
        setGenres(genresData);
        setTrending(trendingData.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleGenreFilter = async (genre) => {
    setSelectedGenre(genre);
    setIsLoading(true);
    try {
      const data = await movieService.getMoviesByGenre(genre, 1, 20);
      setMovies(data.data);
    } catch (error) {
      console.error("Error fetching genre movies:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark">
      {/* Trending Section */}
      {trending.length > 0 && (
        <div className="container-max py-12">
          <h2 className="text-3xl font-bold mb-6">🔥 Trending Now</h2>
          <MovieGrid movies={trending} isLoading={isLoading} />
        </div>
      )}

      {/* Genre Filter */}
      <div className="container-max py-8">
        <h3 className="text-xl font-bold mb-4">Filter by Genre</h3>
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => {
              setSelectedGenre(null);
              setIsLoading(false);
            }}
            className={`px-4 py-2 rounded font-semibold transition ${
              selectedGenre === null
                ? "bg-primary text-white"
                : "bg-darkSecondary text-white hover:bg-primary"
            }`}
          >
            All
          </button>
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => handleGenreFilter(genre)}
              className={`px-4 py-2 rounded font-semibold transition capitalize ${
                selectedGenre === genre
                  ? "bg-primary text-white"
                  : "bg-darkSecondary text-white hover:bg-primary"
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      {/* Movies Grid */}
      <div className="container-max py-12">
        <h2 className="text-3xl font-bold mb-6">
          {selectedGenre
            ? `${selectedGenre.toUpperCase()} Movies`
            : "All Movies"}
        </h2>
        <MovieGrid movies={movies} isLoading={isLoading} />
      </div>
    </div>
  );
}

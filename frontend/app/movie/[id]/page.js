"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  movieService,
  watchlistService,
  watchHistoryService,
} from "@/services/index";
import { useAuthStore } from "@/store/authStore";
import Link from "next/link";
import Image from "next/image";

export default function MovieDetail() {
  const params = useParams();
  const { isAuthenticated } = useAuthStore();
  const [movie, setMovie] = useState(null);
  const [isInWatchlist, setIsInWatchlist] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    const fetchMovieDetail = async () => {
      try {
        setIsLoading(true);
        const movieData = await movieService.getMovieById(params.id);
        setMovie(movieData);

        if (isAuthenticated) {
          const inWatchlist = await watchlistService.isInWatchlist(params.id);
          setIsInWatchlist(inWatchlist);

          // Fetch recommendations based on genre
          if (movieData.genre && movieData.genre.length > 0) {
            const recsData = await movieService.getMoviesByGenre(
              movieData.genre[0],
              1,
              4,
            );
            setRecommendations(
              recsData.data.filter((m) => m._id !== params.id).slice(0, 4),
            );
          }
        }
      } catch (error) {
        console.error("Error fetching movie:", error);
      } finally {
        setIsLoading(false);
      }
    };

    if (params.id) {
      fetchMovieDetail();
    }
  }, [params.id, isAuthenticated]);

  const handleWatchlistToggle = async () => {
    if (!isAuthenticated) {
      alert("Please login to add to watchlist");
      return;
    }

    try {
      if (isInWatchlist) {
        await watchlistService.removeFromWatchlist(movie._id);
      } else {
        await watchlistService.addToWatchlist(movie._id);
      }
      setIsInWatchlist(!isInWatchlist);
    } catch (error) {
      console.error("Error updating watchlist:", error);
    }
  };

  if (isLoading) {
    return <div className="container-max py-20 text-center">Loading...</div>;
  }

  if (!movie) {
    return (
      <div className="container-max py-20 text-center">Movie not found</div>
    );
  }

  return (
    <div className="min-h-screen bg-dark">
      {/* Hero Section */}
      <div className="relative h-96 md:h-screen">
        <Image
          src={movie.posterUrl || movie.thumbnailUrl}
          alt={movie.title}
          fill
          className="object-cover brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark via-transparent to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 container-max pb-12">
          <h1 className="text-5xl md:text-7xl font-bold mb-4">{movie.title}</h1>
          <div className="flex flex-wrap gap-4 items-center mb-6">
            <span className="text-2xl text-primary font-bold">
              ★ {movie.rating}/10
            </span>
            <span className="text-lg">{movie.releaseYear}</span>
            <span className="text-lg">{Math.floor(movie.duration / 60)}m</span>
            {movie.isPremium && (
              <span className="bg-primary px-3 py-1 rounded text-sm font-bold">
                PREMIUM
              </span>
            )}
          </div>
          <p className="text-lg text-gray-300 max-w-2xl mb-8">
            {movie.description}
          </p>

          <div className="flex gap-4 flex-wrap">
            <Link href={`/watch/${movie._id}`} className="btn-primary text-lg">
              ▶ Watch Now
            </Link>
            <button
              onClick={handleWatchlistToggle}
              className={`btn-secondary text-lg ${isInWatchlist ? "bg-primary" : ""}`}
            >
              {isInWatchlist ? "✓ In Watchlist" : "+ Watchlist"}
            </button>
          </div>
        </div>
      </div>

      {/* Movie Info */}
      <div className="container-max py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-4">About This Movie</h2>
            <p className="text-gray-300 leading-relaxed mb-8">
              {movie.description}
            </p>

            <div className="grid grid-cols-2 gap-6">
              {movie.director && (
                <div>
                  <h3 className="text-sm text-gray-400 mb-1">Director</h3>
                  <p className="text-lg font-semibold">{movie.director}</p>
                </div>
              )}
              <div>
                <h3 className="text-sm text-gray-400 mb-1">Duration</h3>
                <p className="text-lg font-semibold">
                  {Math.floor(movie.duration / 60)} min
                </p>
              </div>
              <div>
                <h3 className="text-sm text-gray-400 mb-1">Release Year</h3>
                <p className="text-lg font-semibold">{movie.releaseYear}</p>
              </div>
              <div>
                <h3 className="text-sm text-gray-400 mb-1">Rating</h3>
                <p className="text-lg font-semibold">{movie.rating}/10</p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <div className="bg-darkSecondary p-6 rounded-lg mb-8">
              <h3 className="text-lg font-bold mb-4">Genres</h3>
              <div className="flex flex-wrap gap-2">
                {movie.genre?.map((g) => (
                  <span
                    key={g}
                    className="bg-primary px-3 py-1 rounded text-sm capitalize"
                  >
                    {g}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-darkSecondary p-6 rounded-lg">
              <h3 className="text-lg font-bold mb-4">Views</h3>
              <p className="text-2xl font-bold text-primary">{movie.views}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Similar Movies */}
      {recommendations.length > 0 && (
        <div className="container-max py-16 border-t border-darkSecondary">
          <h2 className="text-3xl font-bold mb-8">Similar Movies</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {recommendations.map((rec) => (
              <Link key={rec._id} href={`/movie/${rec._id}`}>
                <div className="movie-card h-64 md:h-80">
                  <div className="relative w-full h-full">
                    <Image
                      src={rec.thumbnailUrl}
                      alt={rec.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <p className="mt-2 font-semibold hover:text-primary">
                  {rec.title}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

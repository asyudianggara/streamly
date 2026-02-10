"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { movieService, watchHistoryService } from "@/services/index";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function WatchPage() {
  const params = useParams();
  const router = useRouter();
  const { isAuthenticated, user } = useAuthStore();
  const [movie, setMovie] = useState(null);
  const [watchProgress, setWatchProgress] = useState({ currentTime: 0 });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    const fetchMovieData = async () => {
      try {
        setIsLoading(true);
        const movieData = await movieService.getMovieById(params.id);
        setMovie(movieData);

        // Check if user has access (if premium content and free user, deny)
        if (movieData.isPremium && user?.role === "free") {
          router.push(`/movie/${params.id}`);
          return;
        }

        // Get watch progress
        const progress = await watchHistoryService.getWatchProgress(params.id);
        setWatchProgress(progress);
      } catch (error) {
        console.error("Error fetching movie:", error);
        router.push("/home");
      } finally {
        setIsLoading(false);
      }
    };

    if (params.id) {
      fetchMovieData();
    }
  }, [params.id, isAuthenticated, user, router]);

  const handleVideoProgress = async (currentTime) => {
    try {
      const isCompleted = currentTime >= movie.duration * 0.95;
      await watchHistoryService.saveWatchProgress(
        params.id,
        currentTime,
        isCompleted,
      );
    } catch (error) {
      console.error("Error saving watch progress:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark">
        <div className="text-center">
          <div className="animate-spin text-primary text-4xl mb-4">⏳</div>
          <p>Loading video...</p>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark">
        <div className="text-center">
          <p className="text-2xl mb-4">Video not found</p>
          <Link href="/home" className="btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark">
      <div className="container-max py-8">
        <Link
          href={`/movie/${movie._id}`}
          className="text-gray-400 hover:text-white mb-4"
        >
          ← Back to movie
        </Link>

        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">{movie.title}</h1>
          <p className="text-gray-400">
            Duration: {Math.floor(movie.duration / 60)}m • Year:{" "}
            {movie.releaseYear}
          </p>
        </div>

        {/* Vimeo Player */}
        <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
          <iframe
            src={`https://player.vimeo.com/video/${movie.vimeoVideoId}?h=&autoplay=1&title=false&byline=false&portrait=false&background=false`}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
            }}
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            title={movie.title}
          />
        </div>

        {/* Movie Info */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-4">About This Movie</h2>
            <p className="text-gray-300 leading-relaxed">{movie.description}</p>
          </div>

          <div className="bg-darkSecondary p-6 rounded-lg h-fit">
            <h3 className="font-bold mb-4">Details</h3>
            <div className="space-y-3 text-sm">
              <div>
                <span className="text-gray-400">Director:</span>
                <p className="font-semibold">{movie.director || "N/A"}</p>
              </div>
              <div>
                <span className="text-gray-400">Year:</span>
                <p className="font-semibold">{movie.releaseYear}</p>
              </div>
              <div>
                <span className="text-gray-400">Duration:</span>
                <p className="font-semibold">
                  {Math.floor(movie.duration / 60)} minutes
                </p>
              </div>
              <div>
                <span className="text-gray-400">Rating:</span>
                <p className="font-semibold">★ {movie.rating}/10</p>
              </div>
              <div>
                <span className="text-gray-400">Genres:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {movie.genre?.map((g) => (
                    <span
                      key={g}
                      className="bg-primary px-2 py-1 rounded text-xs capitalize"
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

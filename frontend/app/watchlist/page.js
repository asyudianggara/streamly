"use client";

import { useEffect, useState } from "react";
import { watchlistService } from "@/services/index";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import MovieGrid from "@/components/MovieGrid";
import Link from "next/link";

export default function Watchlist() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const [watchlist, setWatchlist] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    fetchWatchlist();
  }, [isAuthenticated, router, page]);

  const fetchWatchlist = async () => {
    try {
      setIsLoading(true);
      const data = await watchlistService.getWatchlist(page, 20);
      setWatchlist(data.data.map((item) => item.movieId));
      setTotalPages(data.pagination.pages);
    } catch (error) {
      console.error("Error fetching watchlist:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemove = async (movieId) => {
    try {
      await watchlistService.removeFromWatchlist(movieId);
      setWatchlist(watchlist.filter((m) => m._id !== movieId));
    } catch (error) {
      console.error("Error removing from watchlist:", error);
    }
  };

  return (
    <div className="min-h-screen bg-dark">
      <div className="container-max py-12">
        <h1 className="text-4xl font-bold mb-12">My Watchlist</h1>

        {watchlist.length === 0 && !isLoading ? (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-400 mb-6">
              Your watchlist is empty
            </p>
            <Link href="/home" className="btn-primary">
              Browse Movies
            </Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {watchlist.map((movie) => (
                <div key={movie._id} className="relative group">
                  <Link href={`/movie/${movie._id}`}>
                    <div className="movie-card h-64 md:h-80" />
                  </Link>
                  <button
                    onClick={() => handleRemove(movie._id)}
                    className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 p-2 rounded opacity-0 group-hover:opacity-100 transition"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-12">
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="btn-secondary"
                >
                  Previous
                </button>
                <span className="px-4 py-2">
                  Page {page} of {totalPages}
                </span>
                <button
                  onClick={() => setPage(Math.min(totalPages, page + 1))}
                  disabled={page === totalPages}
                  className="btn-secondary"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

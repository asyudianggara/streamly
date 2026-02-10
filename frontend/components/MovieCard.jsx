"use client";

import Image from "next/image";
import Link from "next/link";

export default function MovieCard({ movie }) {
  return (
    <Link href={`/movie/${movie._id}`}>
      <div className="movie-card h-64 md:h-80">
        <div className="relative w-full h-full">
          <Image
            src={movie.thumbnailUrl || "/placeholder.jpg"}
            alt={movie.title}
            fill
            className="object-cover transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
            <h3 className="text-lg font-bold">{movie.title}</h3>
            <p className="text-sm text-gray-300">{movie.releaseYear}</p>
            <div className="flex gap-2 mt-2">
              {movie.genre?.slice(0, 2).map((g) => (
                <span key={g} className="text-xs bg-primary px-2 py-1 rounded">
                  {g}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

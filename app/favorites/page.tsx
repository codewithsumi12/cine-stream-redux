"use client";

import MovieCard from "../components/MovieCard";
import { useAppSelector } from "../../lib/hooks";

// Favorites page - shows the movies the user has saved.
// The favorites are read from the Redux store (favorites slice).

export default function FavoritesPage() {
  const favorites = useAppSelector((state) => state.favorites.favorites);

  return (
    <div className="pt-[120px] lg:pt-[68px]">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-5">
          Movies You Love, All in One Place
        </h2>

        {favorites.length === 0 && (
          <p className="opacity-70">
            No favorites yet. Browse movies to add some!
          </p>
        )}

        {favorites.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {favorites.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

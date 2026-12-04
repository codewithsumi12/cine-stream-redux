"use client";

import { useAppDispatch, useAppSelector } from "../../lib/hooks";
import { toggleFavorite } from "../../lib/features/favorites/favoritesSlice";
import type { Movie } from "../../lib/types";

// The Add / Remove favorites button. Clicking it dispatches the
// toggleFavorite action to the Redux store.

export default function FavoriteButton({ movie }: { movie: Movie }) {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector((state) => state.favorites.favorites);

  let favorite = false;
  for (let i = 0; i < favorites.length; i++) {
    if (favorites[i].id === movie.id) {
      favorite = true;
    }
  }

  return (
    <button
      type="button"
      onClick={() => dispatch(toggleFavorite(movie))}
      aria-label={
        favorite
          ? "Remove " + movie.title + " from favorites"
          : "Add " + movie.title + " to favorites"
      }
      className={
        "px-4 py-2 rounded text-sm transition duration-300 " +
        (favorite
          ? "bg-[#E50914] text-white"
          : "bg-transparent border border-current opacity-80 hover:opacity-100")
      }
    >
      {favorite ? "Remove from Favorites" : "Add to Favorites"}
    </button>
  );
}

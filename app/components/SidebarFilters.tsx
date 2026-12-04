"use client";

import { useCallback } from "react";
import { GENRES } from "../../lib/tmdb";
import { useAppDispatch, useAppSelector } from "../../lib/hooks";
import {
  setGenre,
  setMinRating,
  setSortBy,
  clearFilters
} from "../../lib/features/filters/filtersSlice";

// Sidebar filters of the movies page. Every control dispatches
// its change to the global filters slice, and the movie grid
// updates at once from the new store state.

export default function SidebarFilters() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.filters);
  const mode = useAppSelector((state) => state.theme.mode);
  const dark = mode === "dark";

  const handleGenre = useCallback(
    (genreId: number) => {
      dispatch(setGenre(genreId));
    },
    [dispatch]
  );

  const handleClear = useCallback(() => {
    dispatch(clearFilters());
  }, [dispatch]);

  function genreButtonClass(genreId: number) {
    let base = "block w-full text-left px-3 py-2 rounded text-sm mb-1 transition duration-300 ";
    if (filters.genre === genreId) {
      return base + "bg-[#E50914] text-white";
    }
    return (
      base +
      (dark ? "hover:bg-[#333333]" : "hover:bg-gray-200")
    );
  }

  const selectClass =
    "w-full rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#E50914] " +
    (dark ? "bg-[#333333] text-white" : "bg-gray-200 text-gray-900");

  return (
    <aside
      className={
        "rounded-lg p-4 h-fit " + (dark ? "bg-[#1f1f1f]" : "bg-white shadow")
      }
      aria-label="Movie filters"
    >
      <h3 className="font-bold mb-3">Filters</h3>

      <p className="text-sm font-medium mb-2 opacity-80">Category (Genre)</p>
      <div role="group" aria-label="Filter by genre">
        <button
          type="button"
          onClick={() => handleGenre(0)}
          className={genreButtonClass(0)}
        >
          All
        </button>
        {GENRES.map((genre) => (
          <button
            key={genre.id}
            type="button"
            onClick={() => handleGenre(genre.id)}
            className={genreButtonClass(genre.id)}
          >
            {genre.name}
          </button>
        ))}
      </div>

      <p className="text-sm font-medium mt-5 mb-2 opacity-80">
        Minimum Rating: {filters.minRating}+
      </p>
      <input
        type="range"
        min="0"
        max="9"
        step="1"
        value={filters.minRating}
        onChange={(e) => dispatch(setMinRating(Number(e.target.value)))}
        aria-label="Minimum rating"
        className="w-full accent-[#E50914]"
      />

      <p className="text-sm font-medium mt-5 mb-2 opacity-80">Sort by</p>
      <select
        value={filters.sortBy}
        onChange={(e) => dispatch(setSortBy(e.target.value))}
        aria-label="Sort movies"
        className={selectClass}
      >
        <option value="popularity.desc">Popularity</option>
        <option value="vote_average.desc">Rating</option>
        <option value="primary_release_date.desc">Release Date</option>
      </select>

      <button
        type="button"
        onClick={handleClear}
        className="mt-5 w-full bg-[#E50914] text-white px-4 py-2 rounded text-sm hover:bg-red-700 transition duration-300"
      >
        Clear Filters
      </button>
    </aside>
  );
}

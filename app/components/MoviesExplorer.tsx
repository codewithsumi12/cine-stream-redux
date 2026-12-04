"use client";

import { useEffect, useMemo, useCallback, useState } from "react";
import MovieCard from "./MovieCard";
import SidebarFilters from "./SidebarFilters";
import { useAppDispatch, useAppSelector } from "../../lib/hooks";
import { setQuery } from "../../lib/features/filters/filtersSlice";
import type { Movie } from "../../lib/types";

// Movies explorer - the sidebar filters and the movie grid.
// The movies are fetched on the server and given as a prop.
// Filtering and sorting happen here from the global store state:
// useMemo re-calculates the visible list only when the movies or
// the filters change, so the page does not do extra work.

interface MoviesExplorerProps {
  movies: Movie[];
  initialQuery: string;
}

export default function MoviesExplorer({
  movies,
  initialQuery
}: MoviesExplorerProps) {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.filters);
  const [visibleCount, setVisibleCount] = useState(20);

  // if the page was opened with a search query (from the header
  // search), put that query into the store once
  useEffect(() => {
    if (initialQuery !== "") {
      dispatch(setQuery(initialQuery));
    }
  }, [initialQuery, dispatch]);

  // the filtered and sorted list, re-calculated only when needed
  const visibleMovies = useMemo(() => {
    let list = [...movies];

    if (filters.query !== "") {
      const q = filters.query.toLowerCase();
      list = list.filter(
        (movie) => movie.title.toLowerCase().indexOf(q) !== -1
      );
    }

    if (filters.genre !== 0) {
      list = list.filter((movie) => {
        if (!movie.genre_ids) {
          return false;
        }
        return movie.genre_ids.indexOf(filters.genre) !== -1;
      });
    }

    if (filters.minRating > 0) {
      list = list.filter((movie) => movie.vote_average >= filters.minRating);
    }

    if (filters.sortBy === "vote_average.desc") {
      list.sort((a, b) => b.vote_average - a.vote_average);
    } else if (filters.sortBy === "primary_release_date.desc") {
      list.sort((a, b) =>
        (b.release_date || "").localeCompare(a.release_date || "")
      );
    } else {
      list.sort((a, b) => b.popularity - a.popularity);
    }

    return list;
  }, [movies, filters]);

  const handleShowMore = useCallback(() => {
    setVisibleCount((count) => count + 20);
  }, []);

  let heading = "Explore Movies";
  if (filters.query !== "") {
    heading = "Showing results for '" + filters.query + "'";
  }

  const shownMovies = visibleMovies.slice(0, visibleCount);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-5">{heading}</h2>
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:w-64 shrink-0">
          <SidebarFilters />
        </div>
        <div className="flex-1">
          {visibleMovies.length === 0 && (
            <p className="opacity-70">
              No results found for &apos;{filters.query}&apos;
            </p>
          )}
          {visibleMovies.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {shownMovies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          )}
          {visibleCount < visibleMovies.length && (
            <div className="text-center mt-8">
              <button
                type="button"
                onClick={handleShowMore}
                className="bg-[#E50914] text-white px-8 py-2 rounded hover:bg-red-700 transition duration-300"
              >
                Load More
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

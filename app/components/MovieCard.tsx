"use client";

import Link from "next/link";
import Image from "next/image";
import FavoriteButton from "./FavoriteButton";
import { IMAGE_URL } from "../../lib/tmdb";
import { useAppSelector } from "../../lib/hooks";
import type { Movie } from "../../lib/types";

// Movie card component - shows the poster, title, rating,
// release year and a short overview of one movie.
// Clicking the card opens the movie page (/movie/[id]).
// The card colors change with the theme selected in the store.

export default function MovieCard({ movie }: { movie: Movie }) {
  const mode = useAppSelector((state) => state.theme.mode);
  const dark = mode === "dark";

  let year = "N/A";
  if (movie.release_date) {
    year = movie.release_date.substring(0, 4);
  }

  let rating = "0.0";
  if (movie.vote_average) {
    rating = movie.vote_average.toFixed(1);
  }

  // only the fields the favorites list needs are stored,
  // so the full movie object stays small in localStorage
  const favoriteMovie: Movie = {
    id: movie.id,
    title: movie.title,
    overview: movie.overview,
    poster_path: movie.poster_path,
    backdrop_path: movie.backdrop_path,
    release_date: movie.release_date,
    vote_average: movie.vote_average,
    popularity: movie.popularity,
    genre_ids: movie.genre_ids
  };

  return (
    <div
      className={
        "rounded-lg overflow-hidden shadow hover:scale-105 hover:border hover:border-[#E50914] transition duration-300 " +
        (dark ? "bg-[#1f1f1f]" : "bg-white")
      }
    >
      <Link href={"/movie/" + movie.id}>
        {movie.poster_path ? (
          <Image
            src={IMAGE_URL + movie.poster_path}
            alt={movie.title + " poster"}
            width={500}
            height={750}
            className="w-full h-[450px] object-cover"
          />
        ) : (
          <div className="w-full h-[450px] bg-[#333333] flex items-center justify-center text-gray-400">
            No Image
          </div>
        )}
        <div className="p-4 pb-0">
          <h3 className="font-bold truncate">{movie.title}</h3>
          <div
            className={
              "flex justify-between text-sm mt-1 " +
              (dark ? "text-gray-400" : "text-gray-500")
            }
          >
            <span aria-label={"Rating " + rating + " out of 10"}>
              ★ {rating} / 10
            </span>
            <span>{year}</span>
          </div>
          <p
            className={
              "text-sm mt-2 line-clamp-3 " +
              (dark ? "text-gray-400" : "text-gray-600")
            }
          >
            {movie.overview}
          </p>
        </div>
      </Link>
      <div className="p-4">
        <FavoriteButton movie={favoriteMovie} />
      </div>
    </div>
  );
}

import Link from "next/link";
import Image from "next/image";
import { BACKDROP_URL } from "../../lib/tmdb";
import type { Movie } from "../../lib/types";

// Hero section - full width banner (400px height) with a featured
// movie as the background image. This is a Server Component.

export default function Hero({ movie }: { movie: Movie }) {
  if (!movie) {
    return null;
  }

  return (
    <section className="relative h-[400px] overflow-hidden">
      {movie.backdrop_path && (
        <Image
          src={BACKDROP_URL + movie.backdrop_path}
          alt={movie.title + " backdrop"}
          fill
          priority
          className="object-cover"
        />
      )}
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative max-w-7xl mx-auto px-4 h-full flex flex-col justify-center">
        <h1 className="text-3xl md:text-5xl font-bold mb-3">
          Find Your Next Favorite Movie
        </h1>
        <p className="text-gray-200 max-w-xl mb-5">
          Discover trending movies, search for your favorites, and save them
          for later.
        </p>
        <p className="text-gray-300 text-sm mb-1">Featured today</p>
        <h2 className="text-xl md:text-2xl font-bold mb-4">{movie.title}</h2>
        <div>
          <Link
            href={"/movie/" + movie.id}
            className="bg-[#E50914] text-white px-6 py-2 rounded font-medium hover:bg-red-700 transition duration-300 inline-block"
          >
            View Details
          </Link>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import Hero from "./components/Hero";
import MovieCard from "./components/MovieCard";
import { getPopularMovies, addUniqueMovies } from "../lib/tmdb";
import type { Movie } from "../lib/types";

// Home page - a Server Component. The popular movies are fetched
// directly on the server, no useEffect is needed here.
// More pages are loaded by the Load More link (?page=2, ?page=3...),
// and the server fetches and joins those pages together.

export default async function HomePage({
  searchParams
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;
  const page = Number(params.page || "1");

  let movies: Movie[] = [];
  let totalPages = 1;
  let error = "";

  try {
    // fetch all the pages up to the current one and join them
    for (let p = 1; p <= page; p++) {
      const data = await getPopularMovies(p);
      movies = addUniqueMovies(movies, data.results);
      totalPages = data.total_pages;
    }
  } catch {
    error = "Failed to load movies. Please try again later.";
  }

  return (
    <div className="pt-[120px] lg:pt-[68px]">
      {error === "" && movies.length > 0 && <Hero movie={movies[0]} />}

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-5">Popular Movies</h2>

        {error !== "" && (
          <div className="text-center py-10">
            <p className="text-gray-300 mb-4">{error}</p>
            <Link
              href="/"
              className="bg-[#E50914] text-white px-6 py-2 rounded hover:bg-red-700 transition duration-300 inline-block"
            >
              Retry
            </Link>
          </div>
        )}

        {error === "" && movies.length === 0 && (
          <p className="text-gray-400">Loading movies…</p>
        )}

        {error === "" && movies.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}

        {error === "" && page < totalPages && movies.length > 0 && (
          <div className="text-center mt-8">
            <Link
              href={"/?page=" + (page + 1)}
              className="bg-[#E50914] text-white px-8 py-2 rounded hover:bg-red-700 transition duration-300 inline-block"
            >
              Load More
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

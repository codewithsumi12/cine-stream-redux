import MoviesExplorer from "../components/MoviesExplorer";
import { searchMovies, getPopularMovies, addUniqueMovies } from "../../lib/tmdb";
import type { Movie } from "../../lib/types";

// Movies page - a Server Component. It fetches a pool of movies
// on the server (popular movies, or search results when a query
// is in the URL) and gives them to the MoviesExplorer component.
// Filtering and sorting then happen instantly from the Redux
// store on the client, without new server requests.

export default async function MoviesPage({
  searchParams
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const query = params.q || "";

  let movies: Movie[] = [];
  let error = "";

  try {
    if (query !== "") {
      // search results, first 2 pages
      for (let p = 1; p <= 2; p++) {
        const data = await searchMovies(query, p);
        movies = addUniqueMovies(movies, data.results);
      }
    } else {
      // popular movies, first 3 pages (60 movies)
      for (let p = 1; p <= 3; p++) {
        const data = await getPopularMovies(p);
        movies = addUniqueMovies(movies, data.results);
      }
    }
  } catch {
    error = "Failed to load movies. Please try again later.";
  }

  return (
    <div className="pt-[120px] lg:pt-[68px]">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {error !== "" && <p className="opacity-70">{error}</p>}
        {error === "" && (
          <MoviesExplorer movies={movies} initialQuery={query} />
        )}
      </div>
    </div>
  );
}

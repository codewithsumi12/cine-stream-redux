import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import FavoriteButton from "../../components/FavoriteButton";
import { getMovieDetails, IMAGE_URL } from "../../../lib/tmdb";
import type { MovieDetails } from "../../../lib/types";

// Dynamic movie page - /movie/[id]
// The details of the movie are fetched on the server.

// generateMetadata creates the SEO tags of this page from the
// movie's own title and overview.
export async function generateMetadata({
  params
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  try {
    const movie: MovieDetails = await getMovieDetails(id);
    return {
      title: movie.title + " | Cine-Stream",
      description: movie.overview
    };
  } catch {
    return {
      title: "Movie | Cine-Stream",
      description: "Movie details on Cine-Stream."
    };
  }
}

export default async function MoviePage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let movie: MovieDetails | null = null;
  let error = "";

  try {
    movie = await getMovieDetails(id);
  } catch {
    error = "Failed to load movies. Please try again later.";
  }

  if (error !== "" || movie === null) {
    return (
      <div className="pt-[120px] lg:pt-[68px]">
        <div className="max-w-5xl mx-auto px-4 py-10 text-center">
          <p className="text-gray-300 mb-4">
            {error || "Failed to load movies. Please try again later."}
          </p>
          <Link
            href="/movies"
            className="bg-[#E50914] text-white px-6 py-2 rounded hover:bg-red-700 transition duration-300 inline-block"
          >
            Back to Movies
          </Link>
        </div>
      </div>
    );
  }

  let year = "N/A";
  if (movie.release_date) {
    year = movie.release_date.substring(0, 4);
  }

  const cast = movie.credits ? movie.credits.cast.slice(0, 10) : [];

  return (
    <div className="pt-[120px] lg:pt-[68px]">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <Link
          href="/movies"
          className="text-gray-300 hover:text-white text-sm"
        >
          ← Back to Movies
        </Link>

        <div className="flex flex-col md:flex-row gap-8 mt-5">
          {movie.poster_path ? (
            <Image
              src={IMAGE_URL + movie.poster_path}
              alt={movie.title + " poster"}
              width={500}
              height={750}
              className="w-full md:w-72 h-[450px] object-cover rounded-lg shrink-0"
            />
          ) : (
            <div className="w-full md:w-72 h-[450px] bg-[#333333] rounded-lg flex items-center justify-center text-gray-400 shrink-0">
              No Image
            </div>
          )}

          <div>
            <h1 className="text-3xl font-bold mb-3">{movie.title}</h1>
            <p className="text-gray-400 mb-4">
              <span aria-label={"Rating " + movie.vote_average.toFixed(1) + " out of 10"}>
                ★ {movie.vote_average.toFixed(1)} / 10
              </span>{" "}
              · {year}
            </p>
            <p className="text-gray-300 leading-relaxed mb-6">
              {movie.overview}
            </p>

            <FavoriteButton movie={movie} />

            {cast.length > 0 && (
              <div className="mt-8">
                <h2 className="text-xl font-bold mb-3">Cast</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {cast.map((person) => (
                    <li key={person.id} className="text-gray-300 text-sm">
                      <span className="text-white font-medium">
                        {person.name}
                      </span>{" "}
                      as {person.character}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

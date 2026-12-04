// All the TMDB API calls of the app are written in this file.
// These functions run on the server (in Server Components),
// so the data is fetched before the page is sent to the browser.

import type { Movie } from "./types";

const API_KEY = process.env.NEXT_PUBLIC_TMDB_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

export const IMAGE_URL = "https://image.tmdb.org/t/p/w500";
export const BACKDROP_URL = "https://image.tmdb.org/t/p/w1280";

// the genres given in the brief, with their TMDB genre ids
export const GENRES = [
  { id: 28, name: "Action" },
  { id: 35, name: "Comedy" },
  { id: 18, name: "Drama" },
  { id: 27, name: "Horror" },
  { id: 878, name: "Sci-Fi" }
];

// small helper to call the API and return the json data
async function fetchFromTMDB(endpoint: string) {
  let separator = "?";
  if (endpoint.indexOf("?") !== -1) {
    separator = "&";
  }
  const response = await fetch(
    BASE_URL + endpoint + separator + "api_key=" + API_KEY
  );
  if (!response.ok) {
    throw new Error("API request failed");
  }
  const data = await response.json();
  return data;
}

// get the popular movies (fetched on the server for the home page)
export function getPopularMovies(page: number) {
  return fetchFromTMDB("/movie/popular?page=" + page);
}

// search movies by a query word
export function searchMovies(query: string, page: number) {
  return fetchFromTMDB(
    "/search/movie?query=" + encodeURIComponent(query) + "&page=" + page
  );
}

// get movies of one genre, with sorting
export function getMoviesByGenre(genreId: number, sortBy: string, page: number) {
  return fetchFromTMDB(
    "/discover/movie?with_genres=" +
      genreId +
      "&sort_by=" +
      sortBy +
      "&page=" +
      page
  );
}

// get full details of one movie, along with its cast
export function getMovieDetails(movieId: string) {
  return fetchFromTMDB("/movie/" + movieId + "?append_to_response=credits");
}

// add movies to a list, skipping the ones already in it.
// (the TMDB list can shift between pages, so the same movie
// sometimes comes on two pages)
export function addUniqueMovies(list: Movie[], newMovies: Movie[]) {
  const result = [...list];
  for (let i = 0; i < newMovies.length; i++) {
    let exists = false;
    for (let j = 0; j < result.length; j++) {
      if (result[j].id === newMovies[i].id) {
        exists = true;
      }
    }
    if (!exists) {
      result.push(newMovies[i]);
    }
  }
  return result;
}

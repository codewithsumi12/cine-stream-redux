// Type of one movie object that comes from the TMDB API
export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  popularity: number;
  genre_ids?: number[];
}

// One person in the cast of a movie
export interface CastMember {
  id: number;
  name: string;
  character: string;
}

// Movie details also have the credits (cast) added
export interface MovieDetails extends Movie {
  credits?: {
    cast: CastMember[];
  };
}

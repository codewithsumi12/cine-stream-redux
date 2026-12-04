import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Movie } from "../../types";

// Favorites slice - the favorite movies of the user live in the
// global Redux store now (in Sprint 9 this was done with the
// Context API, in this sprint it is migrated to a Redux slice).

interface FavoritesState {
  favorites: Movie[];
}

const initialState: FavoritesState = {
  favorites: []
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: initialState,
  reducers: {
    // add the movie if it is not a favorite, remove it if it is
    toggleFavorite: (state, action: PayloadAction<Movie>) => {
      const movie = action.payload;
      let found = false;
      for (let i = 0; i < state.favorites.length; i++) {
        if (state.favorites[i].id === movie.id) {
          found = true;
        }
      }
      if (found) {
        state.favorites = state.favorites.filter(
          (fav) => fav.id !== movie.id
        );
      } else {
        state.favorites.push(movie);
      }
    },
    // set the full list (used when loading from localStorage)
    setFavorites: (state, action: PayloadAction<Movie[]>) => {
      state.favorites = action.payload;
    }
  }
});

export const { toggleFavorite, setFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;

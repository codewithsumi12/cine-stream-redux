import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

// Filters slice - the sidebar filter values of the movies page
// are kept in the global store. When a filter changes, the movie
// grid reads the new values from the store and updates at once.

interface FiltersState {
  genre: number; // 0 means All genres
  minRating: number; // minimum rating, 0 to 9
  sortBy: string; // popularity.desc, vote_average.desc, primary_release_date.desc
  query: string; // search text
}

const initialState: FiltersState = {
  genre: 0,
  minRating: 0,
  sortBy: "popularity.desc",
  query: ""
};

const filtersSlice = createSlice({
  name: "filters",
  initialState: initialState,
  reducers: {
    setGenre: (state, action: PayloadAction<number>) => {
      state.genre = action.payload;
    },
    setMinRating: (state, action: PayloadAction<number>) => {
      state.minRating = action.payload;
    },
    setSortBy: (state, action: PayloadAction<string>) => {
      state.sortBy = action.payload;
    },
    setQuery: (state, action: PayloadAction<string>) => {
      state.query = action.payload;
    },
    clearFilters: (state) => {
      state.genre = 0;
      state.minRating = 0;
      state.sortBy = "popularity.desc";
      state.query = "";
    }
  }
});

export const { setGenre, setMinRating, setSortBy, setQuery, clearFilters } =
  filtersSlice.actions;
export default filtersSlice.reducer;

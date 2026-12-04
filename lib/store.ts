import { configureStore } from "@reduxjs/toolkit";
import favoritesReducer from "./features/favorites/favoritesSlice";
import filtersReducer from "./features/filters/filtersSlice";
import themeReducer from "./features/theme/themeSlice";

// The global store of the app. All the shared state of the app
// (favorites, filters and theme) lives here in one place.

export const makeStore = () => {
  return configureStore({
    reducer: {
      favorites: favoritesReducer,
      filters: filtersReducer,
      theme: themeReducer
    }
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];

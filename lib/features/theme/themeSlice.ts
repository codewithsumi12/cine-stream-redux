import { createSlice } from "@reduxjs/toolkit";

// Theme slice - the dark / light mode of the whole app is
// controlled by the global store (Theme Manager).

interface ThemeState {
  mode: string; // "dark" or "light"
}

const initialState: ThemeState = {
  mode: "dark"
};

const themeSlice = createSlice({
  name: "theme",
  initialState: initialState,
  reducers: {
    // switch between dark and light mode
    toggleTheme: (state) => {
      if (state.mode === "dark") {
        state.mode = "light";
      } else {
        state.mode = "dark";
      }
    }
  }
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;

"use client";

import { useRef, useEffect } from "react";
import { Provider } from "react-redux";
import { makeStore } from "../lib/store";
import type { AppStore } from "../lib/store";
import { setFavorites } from "../lib/features/favorites/favoritesSlice";

// StoreProvider wraps the whole app with the Redux store.
// It also syncs the favorites slice with localStorage, so the
// favorites survive a page refresh (the Redux store itself
// lives only in memory).

export default function StoreProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const storeRef = useRef<AppStore | null>(null);
  if (!storeRef.current) {
    storeRef.current = makeStore();
  }
  const store = storeRef.current;

  useEffect(() => {
    // load the saved favorites from localStorage on first load
    const saved = localStorage.getItem("favorites");
    if (saved !== null) {
      store.dispatch(setFavorites(JSON.parse(saved)));
    }

    // save the favorites to localStorage whenever they change
    let oldFavorites = store.getState().favorites.favorites;
    const unsubscribe = store.subscribe(() => {
      const newFavorites = store.getState().favorites.favorites;
      if (newFavorites !== oldFavorites) {
        oldFavorites = newFavorites;
        localStorage.setItem("favorites", JSON.stringify(newFavorites));
      }
    });
    return unsubscribe;
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}

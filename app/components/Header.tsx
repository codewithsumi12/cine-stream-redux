"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useAppDispatch, useAppSelector } from "../../lib/hooks";
import { toggleTheme } from "../../lib/features/theme/themeSlice";

// Header component - fixed at the top of the page.
// Logo on the left, search bar in the center, navigation and the
// theme toggle button on the right. The search is debounced by
// 300ms. The theme button dispatches the toggleTheme action to
// the Redux store.

export default function Header() {
  const [searchText, setSearchText] = useState("");
  const router = useRouter();
  const pathname = usePathname();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dispatch = useAppDispatch();
  const mode = useAppSelector((state) => state.theme.mode);
  const dark = mode === "dark";

  function handleSearchChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    setSearchText(value);

    // debounce: cancel the old timer and wait 300ms after the
    // user stops typing, then go to the movies page with the query
    if (timer.current) {
      clearTimeout(timer.current);
    }
    timer.current = setTimeout(() => {
      if (value.trim() === "") {
        if (pathname === "/movies") {
          router.push("/movies");
        }
      } else {
        router.push("/movies?q=" + encodeURIComponent(value.trim()));
      }
    }, 300);
  }

  return (
    <header
      className={
        "fixed top-0 left-0 right-0 z-40 border-b " +
        (dark
          ? "bg-[#141414]/95 border-[#333333]"
          : "bg-white/95 border-gray-300")
      }
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <Link href="/" className="text-[#E50914] text-2xl font-bold shrink-0">
          Cine-Stream
        </Link>

        <input
          type="text"
          placeholder="Search movies..."
          aria-label="Search movies"
          value={searchText}
          onChange={handleSearchChange}
          className={
            "w-full lg:w-96 rounded px-4 py-2 outline-none focus:ring-2 focus:ring-[#E50914] " +
            (dark
              ? "bg-[#333333] text-white placeholder-gray-400"
              : "bg-gray-200 text-gray-900 placeholder-gray-500")
          }
        />

        <div className="flex items-center gap-5 shrink-0">
          <nav className="flex gap-5" aria-label="Main navigation">
            <Link
              href="/"
              className={
                "transition duration-300 " +
                (dark
                  ? "text-gray-300 hover:text-white"
                  : "text-gray-600 hover:text-black")
              }
            >
              Home
            </Link>
            <Link
              href="/movies"
              className={
                "transition duration-300 " +
                (dark
                  ? "text-gray-300 hover:text-white"
                  : "text-gray-600 hover:text-black")
              }
            >
              Movies
            </Link>
            <Link
              href="/favorites"
              className={
                "transition duration-300 " +
                (dark
                  ? "text-gray-300 hover:text-white"
                  : "text-gray-600 hover:text-black")
              }
            >
              Favorites
            </Link>
          </nav>
          <button
            type="button"
            onClick={() => dispatch(toggleTheme())}
            aria-label="Toggle dark / light theme"
            className={
              "px-3 py-1.5 rounded text-sm border transition duration-300 " +
              (dark
                ? "border-gray-500 text-gray-200 hover:bg-[#333333]"
                : "border-gray-400 text-gray-700 hover:bg-gray-200")
            }
          >
            {dark ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </div>
    </header>
  );
}

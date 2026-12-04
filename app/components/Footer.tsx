"use client";

import Link from "next/link";
import { useAppSelector } from "../../lib/hooks";

// Simple footer with links and copyright text.
// Its colors change with the theme selected in the store.

export default function Footer() {
  const mode = useAppSelector((state) => state.theme.mode);
  const dark = mode === "dark";

  const linkClass =
    "transition duration-300 " +
    (dark
      ? "text-gray-400 hover:text-white"
      : "text-gray-500 hover:text-black");

  return (
    <footer
      className={
        "border-t mt-10 " + (dark ? "border-[#333333]" : "border-gray-300")
      }
    >
      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-3">
        <p className={"text-sm " + (dark ? "text-gray-400" : "text-gray-500")}>
          © 2026 Cine-Stream. All rights reserved.
        </p>
        <div className="flex gap-5 text-sm">
          <Link href="/" className={linkClass}>
            Home
          </Link>
          <Link href="/movies" className={linkClass}>
            Movies
          </Link>
          <Link href="/favorites" className={linkClass}>
            Favorites
          </Link>
        </div>
        <p className={"text-sm " + (dark ? "text-gray-500" : "text-gray-400")}>
          Movie data provided by TMDB.
        </p>
      </div>
    </footer>
  );
}

# Cine-Stream (Next.js + Redux)

Cine-Stream is a movie discovery app built for the client **StreamFlix**. This version adds **global state management with Redux Toolkit** to the Next.js 15 app from Sprint 9 (Sprint 10 — Track A: Advanced State Architecture). It fetches real movie data from the TMDB API.

## Features

- Popular movies fetched **on the server** (Server Components, no useEffect)
- **Global state with Redux Toolkit** — one store for the whole app:
  - **Favorites slice** — favorites were migrated from the Context API to a Redux slice; add/remove happens through dispatch actions
  - **Filters slice** — the movies page sidebar filters (Genre, Minimum Rating, Sort) live in the store; the grid updates instantly when a filter changes
  - **Theme slice** — a Dark / Light Theme Manager controlled entirely by the global store
- Favorites are synced with **Local Storage**, so they survive a page refresh
- **useMemo / useCallback** are used so filtering a large list does not re-calculate or re-render more than needed
- Search movies from the header (300ms debounce, opens the movies page)
- Separate page for every movie: `/movie/[id]`, with SEO tags generated from the movie's title and overview (`generateMetadata`)
- Separate favorites page (`/favorites`)
- Responsive design, dark `#141414` / red `#E50914` theme, Inter font

## Tech Used

- Next.js 15 (App Router) + TypeScript
- Redux Toolkit + react-redux
- Tailwind CSS
- TMDB API (real data, no mock data)

## How the store is organized

- `lib/store.ts` — the global store (configureStore)
- `lib/features/favorites/favoritesSlice.ts` — favorites state + toggle action
- `lib/features/filters/filtersSlice.ts` — genre, rating, sort and search state
- `lib/features/theme/themeSlice.ts` — dark / light mode state
- `app/StoreProvider.tsx` — wraps the app with the store and syncs favorites with Local Storage

## How to Run the Project

1. Install the packages:

```
npm install
```

2. Create a file named `.env.local` in the project root and add your TMDB API key (see `.env.example`):

```
NEXT_PUBLIC_TMDB_KEY=your_tmdb_api_key_here
```

3. Start the development server:

```
npm run dev
```

4. Open http://localhost:3000 in the browser.

For production:

```
npm run build
npm start
```

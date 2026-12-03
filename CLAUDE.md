# Geodle

Players guess a country from its outline in a daily puzzle.

## Stack

Geodle uses TanStack Start v1.159 or later, Vite 7, React 19, Tailwind CSS v4, seedrandom, and fuzzysort.

## Architecture

* Derive the daily answer with `seedrandom(SALT + puzzleNumber)`. Never store it.
* Use `.inputValidator()` with `createServerFn`. Do not use `.validator()`.
* Use `shellComponent` for the root HTML wrapper. Do not use `component` for it.
* Export `getRouter()` from `src/router.tsx`. The router generates `src/routeTree.gen.ts`.
* Read server variables from `process.env` in server functions. Vite exposes only variables with the `VITE_` prefix through `import.meta.env`.
* Run `mise run data` to prepare country metadata and download the Borderly silhouettes. Vite loads the SVGs with a `?raw` glob.
* Assign difficulty with explicit country sets. Do not calculate it from area.

## Style and copy

* Use Tailwind CSS v4 with `@tailwindcss/vite`. Do not use baseline-ui or gradients.
* Use a paper background in `#f5f0e8`, Playfair Display for headings, and a muted gold accent for the map design.
* Use `text-balance` for headings, `text-pretty` for body text, and `tabular-nums` for numeric data.
* Use `min-h-dvh` instead of `min-h-screen`.
* Apply `/unslop` to Geodle copy, including metadata. Do not use em dashes, en dashes, or hyphens as sentence separators.

## Data files

* `src/data/silhouettes/*.svg` contains the 239 Borderly country outlines. They use `currentColor` for the fill.
* `src/data/countries-meta.json` contains country centers and difficulty levels. Keep it on the server.
* `src/data/countries-list.json` supplies the country names for autocomplete in the browser.

## Development

* Never start the dev server from Claude. The user starts it on port 5543.
* Use Bun as the package manager. Do not use pnpm, npm, or Yarn.
* Run tasks through `mise run`. Do not call Bun or Vitest directly.
* Run `mise run check` after changes to check TypeScript types.
* Run `mise run test` for the Vitest suite. Tests in `tests/` use jsdom and exercise server function logic without the `createServerFn` runtime.

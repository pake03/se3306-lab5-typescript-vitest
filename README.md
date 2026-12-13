# SE3306 Experiment 5: TypeScript and Vitest

A Vue 3 + TypeScript movie-list practice project. It combines the worksheet's type exercises with local Vitest component, composable, and mocked API tests.

## Run locally

Requirements: Node.js 20+ and pnpm 9+.

```bash
pnpm install
pnpm dev
pnpm test
pnpm typecheck
pnpm coverage
pnpm build
pnpm preview
```

The Vite development server listens on port `5173`. Tests run in jsdom and never call a real network service. The app's demo API waits 300 ms and returns local seed data.

## What is covered

- Explicit primitive, array, union, function, and optional-parameter types
- `Movie`, `MovieDraft` (`Omit`), and `MovieSummary` (`Pick`) models
- Immutable watched filtering and rating sort helpers
- Strict Vue props and tuple-style emits with a numeric movie id
- A typed search and paginated list that reveals three more results without overflowing
- A composable that adds, toggles, removes, and validates persisted movies
- Vitest T1 component tests, T2 composable and `@ts-expect-error` contract checks, and T3 mocked API success/error/retry tests (16 passing tests)
- GitHub Actions quality gate: install, test, typecheck, then build

## Project structure

```text
src/
  api/movies.ts                 Demo async API
  components/MovieCard.vue      Typed card props and emits
  components/MovieList.vue      Search and bounded load-more interaction
  composables/useMovies.ts      Typed persistent movie state
  data/movies.ts                Local fixtures
  test/setup.ts                 Isolated localStorage before each test
  App.vue                       Loading, success, error, and retry states
  types.ts                      Shared types and typed utilities
  *.spec.ts                     Unit, component, and API mock tests
.github/workflows/ci.yml        CI quality gate
实验报告.md                       Exercise notes and verification record
```

Latest local verification: 16 tests pass; V8 coverage is 97.29% statements, 89.28% branches, 100% functions, and 98.41% lines. `pnpm typecheck` and `pnpm build` pass.

## Deployment

This is a client-only static app. Build output is in `dist/`. When hosting below a URL subpath, keep Vite's `base` and the router history base aligned; this project uses no client-side router. A static host should serve `index.html` as the fallback for unknown paths.

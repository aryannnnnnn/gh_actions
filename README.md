# Fullstack CI/CD Playground

Monorepo (npm workspaces) with a React/Vite frontend and an Express/TypeScript
backend, built as a training ground for hand-writing GitHub Actions pipelines.

## Structure

```
.
├── fe/                 # React + Vite + TypeScript SPA
│   ├── src/
│   └── ...
├── be/                 # Express + TypeScript API
│   ├── src/
│   ├── test/
│   └── ...
└── package.json        # workspace root
```

`fe` calls `be`'s `/api/health` endpoint on load and renders the result — a
minimal but real cross-service dependency to exercise in CI (e.g. spinning up
`be` before running `fe` e2e tests, if you add any).

## Requirements

- Node >= 20 (see `.nvmrc`)
- npm 10+

## Setup

```bash
npm install
cp be/.env.example be/.env
```

## Development

```bash
npm run dev:be   # http://localhost:4000
npm run dev:fe   # http://localhost:5173
```

## Available scripts

Run from the repo root; each fans out to both workspaces via
`--workspaces --if-present`. Run inside `fe/` or `be/` to target one app.

| Script                  | Description                             |
| ----------------------- | --------------------------------------- |
| `npm run lint`          | ESLint over both workspaces             |
| `npm run lint:fix`      | ESLint with autofix                     |
| `npm run typecheck`     | `tsc` type checking, no emit            |
| `npm run test`          | Vitest unit/integration tests           |
| `npm run test:coverage` | Vitest with coverage report             |
| `npm run build`         | Production build (`fe/dist`, `be/dist`) |
| `npm run format`        | Prettier check (repo-wide)              |
| `npm run format:fix`    | Prettier write (repo-wide)              |

## CI/CD

No workflows are checked in on purpose — `.github/workflows/` is yours to
write. The scripts above are the building blocks; a typical pipeline wires
them up as stages:

1. **install** — `npm ci`
2. **lint** — `npm run lint`
3. **typecheck** — `npm run typecheck`
4. **test** — `npm run test` (add `--coverage` and upload the report)
5. **build** — `npm run build`
6. optionally: **docker build**, **deploy**

Since this is an npm workspaces monorepo, worth exploring in your workflow:
path filters (only run `fe` jobs when `fe/**` changes), a build matrix across
workspaces, dependency caching keyed on `package-lock.json`, and artifact
upload of `fe/dist` / `be/dist` between jobs.

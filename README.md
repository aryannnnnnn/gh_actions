# GitHub Actions Playground 🚀

A small but realistic Node.js (Express) app to practice **GitHub Actions** on.
The app gives you real things to build, test, lint, containerize, and deploy —
you write the workflows yourself.

## The app

A tiny REST API with an in-memory todo list:

| Method | Route        | Description                       |
| ------ | ------------ | --------------------------------- |
| GET    | `/`          | Greeting                          |
| GET    | `/health`    | Health check (used by Docker)     |
| GET    | `/version`   | Reports version + git commit      |
| GET    | `/todos`     | List todos                        |
| POST   | `/todos`     | Create a todo (`{ "title": "" }`) |

## Run it locally

```bash
npm install        # install dependencies
npm start          # run the server  -> http://localhost:3000
npm run dev        # run with auto-reload
npm test           # run tests (node:test)
npm run lint       # eslint
npm run format     # prettier check
npm run build      # writes dist/manifest.json
```

With Docker:

```bash
docker compose up --build      # http://localhost:3000
# or
docker build -t playground .
docker run -p 3000:3000 playground
```

## Hooks for your workflows

These scripts and files are the commands a CI/CD pipeline would call:

- **Lint:** `npm run lint` / `npm run format`
- **Test:** `npm test` (also `npm run test:coverage`)
- **Build:** `npm run build` → outputs `dist/manifest.json` (try uploading as an artifact)
- **Image:** `Dockerfile` accepts `--build-arg APP_VERSION=` and `GIT_COMMIT=`
- **Deploy target:** image is meant to be pushed to Docker Hub / any registry

The `Dockerfile` is multi-stage, runs as non-root, and has a `HEALTHCHECK` so you
can wire readiness probes. `node:20` is the supported runtime (`engines` in
`package.json`).

## Ideas to build

- A **CI** workflow: lint + test (try a Node version **matrix**) + build, with **caching** and an uploaded **artifact**.
- A **Docker publish** workflow: build and push to Docker Hub on `main` and on version tags (use repo **secrets**).
- A **release** workflow: create a GitHub Release on `v*.*.*` tags.
- A **deploy** workflow using **environments** + approval gates.
- Extras: CodeQL scanning, `dependabot.yml`, a scheduled (`cron`) job, multi-platform images. 

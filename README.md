# merissahermanson.com

> Portfolio Website — Vue 2.7, built with Vite.

## Setup

Requires Node 20 or newer.

```bash
npm install
```

## Develop

```bash
npm run dev       # dev server with hot reload at http://localhost:8080
npm run build     # production build into dist/
npm run preview   # serve the dist/ build locally at http://localhost:8080
npm run lint      # check src/ with ESLint
```

Images, videos and JSON strings live in `static/` and are served at `/static/...`;
the build copies them into `dist/static`.

## Deploy (DreamHost)

1. Copy `.env.deploy.example` to `.env.deploy` and fill in your DreamHost SSH user, host and site path.
2. Set up an SSH key once: `ssh-copy-id USER@HOST`.
3. `./deploy.sh --dry-run` to preview, then `npm run deploy` to build and upload.

The deploy never deletes files on the server, so the `/photography` gallery is left alone.

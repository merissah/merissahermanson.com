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

## Password-protected case studies (`/work/`)

The enterprise case studies are a second app (`work/index.html`, `src/work/`)
built into `dist/work/` by `vite build --mode work` (part of `npm run build`).
None of their text or images are in the public bundle or in `dist/static`.
`dist/work/.htaccess` turns on HTTP basic auth for the folder and sends
`/work/...` addresses to the app.

One-time setup on DreamHost (choose the password yourself; it is never stored
in this repo):

```bash
ssh your_dreamhost_user@your_host
mkdir -p ~/.htpasswds && htpasswd -c ~/.htpasswds/work a_login_name
echo ~/.htpasswds/work
```

To try the password prompt on this Mac before deploying (uses the Apache that
comes with macOS and the real `.htaccess`; the first run asks you to choose a
local test login):

```bash
npm run build && npm run preview:protected
```

Then open http://localhost:8092/work/.

Put that last path in `.env.deploy` as `WORK_HTPASSWD=...`. `deploy.sh` writes
it into `dist/work/.htaccess` and refuses to deploy without it.

- Add a finished study: a page in `src/work/pages/`, an entry in
  `src/work/studies.js` (also shown as a locked card on the homepage), images
  in `work/images/`.
- Pre-release work must never be committed (this repo is public): put the page
  in `src/work/private/` (named after its slug in PascalCase, for example
  `Navigation.vue`) and its images in `work/private/`. Both are git-ignored and
  still built into `/work/`. List it in `src/work/upcoming.js` until it is ready.

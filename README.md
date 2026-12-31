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
Visitors sign in on `/work/login.php`, a page in the site's style. It checks
the password against a password file on the server and sets a `work_auth`
cookie for 30 days. `dist/work/.htaccess` redirects anyone without that cookie
to the login page, for every address under `/work/` (pages, images, video,
demos), and sends `/work/...` addresses to the app. To sign out, visit
`/work/login.php?logout=1`.

One-time setup:

1. On DreamHost, create the password file (choose the password yourself; it
   is never stored in this repo). Use `-B`: the login page only accepts
   bcrypt passwords. The login name doesn't matter; visitors only type the
   password.

   ```bash
   ssh your_dreamhost_user@your_host
   mkdir -p ~/.htpasswds && htpasswd -B -c ~/.htpasswds/work guest
   echo ~/.htpasswds/work
   ```

   Put the path it prints in `.env.deploy` as `WORK_HTPASSWD=...`.

2. On this Mac, add the secret cookie value to `.env.deploy` (it is written
   there directly; you never need to see it):

   ```bash
   printf '\nWORK_TOKEN=%s\n' "$(openssl rand -hex 32)" >> .env.deploy
   ```

`deploy.sh` writes both into `dist/work/.htaccess` (which `login.php` reads)
and refuses to deploy if either is missing. To sign everyone out, replace
`WORK_TOKEN` with a new value and deploy again.

To try the protected pages on this Mac before deploying (uses the Apache that
comes with macOS; the first run asks you to choose a local test login):

```bash
npm run build && npm run preview:protected
```

Then open http://localhost:8092/work/. macOS has no PHP, so this preview uses
the browser's own password prompt in place of the login page; the login page
itself only runs on the server.

- Add a finished study: a page in `src/work/pages/`, an entry in
  `src/work/studies.js` (also shown as a locked card on the homepage), images
  in `work/images/`.
- Pre-release work must never be committed (this repo is public): put the page
  in `src/work/private/` (named after its slug in PascalCase, for example
  `Navigation.vue`) and its images in `work/private/`. Both are git-ignored and
  still built into `/work/`. List it in `src/work/upcoming.js` until it is ready.

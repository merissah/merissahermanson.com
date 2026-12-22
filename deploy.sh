#!/usr/bin/env bash
# Upload the built site (dist/) to DreamHost over SSH/rsync.
#
# One-time setup: copy .env.deploy.example to .env.deploy and fill in your
# DreamHost SFTP/SSH user and host. Use an SSH key (ssh-copy-id) so you are not
# asked for a password on every deploy.
#
# Usage:  npm run deploy           (build + upload)
#         ./deploy.sh --dry-run    (show what would change, upload nothing)
set -euo pipefail
cd "$(dirname "$0")"

if [[ ! -f .env.deploy ]]; then
  echo "Missing .env.deploy - copy .env.deploy.example and fill it in." >&2
  exit 1
fi
# shellcheck disable=SC1091
source .env.deploy
: "${DEPLOY_USER:?set DEPLOY_USER in .env.deploy}"
: "${DEPLOY_HOST:?set DEPLOY_HOST in .env.deploy}"
: "${DEPLOY_PATH:?set DEPLOY_PATH in .env.deploy}"

if [[ ! -f dist/index.html ]]; then
  echo "No build found - run 'npm run build' first." >&2
  exit 1
fi

# No --delete: the server also holds the /photography gallery and its own
# .htaccess, which are not part of this build and must be left alone.
# .deployignore lists files that stay in the repo but must never go live.
rsync -avz --human-readable --exclude-from=.deployignore "$@" dist/ "${DEPLOY_USER}@${DEPLOY_HOST}:${DEPLOY_PATH%/}/"

echo "Deployed to https://merissahermanson.com"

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

# /work/ (the case studies) is password protected: dist/work/.htaccess sends
# anyone without the work_auth cookie to dist/work/login.php. Two settings in
# .env.deploy fill in its placeholders:
#   WORK_HTPASSWD  absolute path of the password file on the server (outside
#                  the web folder), made with htpasswd -B
#   WORK_TOKEN     the secret cookie value: 64 hex characters (see README)
# Never upload /work/ unprotected.
WORK_HTPASSWD="${WORK_HTPASSWD:-}"
WORK_TOKEN="${WORK_TOKEN:-}"
if [[ ! -f dist/work/.htaccess || ! -f dist/work/login.php ]]; then
  echo "dist/work/.htaccess or dist/work/login.php is missing - run 'npm run build'." >&2
  exit 1
fi
if [[ "$WORK_HTPASSWD" != /* ]]; then
  echo "Set WORK_HTPASSWD in .env.deploy to the absolute path of the /work/ password file on the server." >&2
  exit 1
fi
if [[ ! "$WORK_TOKEN" =~ ^[0-9a-f]{64}$ ]]; then
  echo "Set WORK_TOKEN in .env.deploy to 64 hex characters (see README)." >&2
  exit 1
fi
sed -i.bak -e "s#__HTPASSWD_FILE__#${WORK_HTPASSWD}#" -e "s#__WORK_TOKEN__#${WORK_TOKEN}#" dist/work/.htaccess && rm dist/work/.htaccess.bak
if grep -qE "__HTPASSWD_FILE__|__WORK_TOKEN__" dist/work/.htaccess \
  || ! grep -qF "RewriteCond %{HTTP_COOKIE} !(^|;\s*)work_auth=${WORK_TOKEN}(;|\$)" dist/work/.htaccess \
  || ! grep -q "^RewriteRule \^(\.\*)\$ login\.php" dist/work/.htaccess; then
  echo "dist/work/.htaccess is not set up for password protection - not deploying." >&2
  exit 1
fi

# No --delete: the server also holds the /photography gallery and its own
# .htaccess, which are not part of this build and must be left alone.
# .deployignore lists files that stay in the repo but must never go live.
rsync -avz --human-readable --exclude-from=.deployignore "$@" dist/ "${DEPLOY_USER}@${DEPLOY_HOST}:${DEPLOY_PATH%/}/"

echo "Deployed to https://merissahermanson.com"

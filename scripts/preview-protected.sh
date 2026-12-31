#!/usr/bin/env bash
# Preview the built site (dist/) with the /work/ password prompt working, using
# the Apache web server that comes with macOS and the real dist/work/.htaccess.
#
# Usage:  npm run build && npm run preview:protected
#         then open http://localhost:8092/work/  (Ctrl+C stops it)
#
# The first run asks you to choose a login and password for this Mac only.
# They are kept in .preview-protected/ (git-ignored, never deployed).
set -euo pipefail
cd "$(dirname "$0")/.."
PORT="${PORT:-8092}"
DIR="${PREVIEW_DIR:-$PWD/.preview-protected}"

if [[ ! -f dist/work/.htaccess ]]; then
  echo "No build found - run 'npm run build' first." >&2
  exit 1
fi
mkdir -p "$DIR"
if [[ ! -f "$DIR/htpasswd" ]]; then
  echo "Choose a test login for this local preview (not your live password)."
  read -rp "Login name: " name
  htpasswd -B -c "$DIR/htpasswd" "$name"
fi

# A copy of the build, with the password file pointed at the local one.
rm -rf "$DIR/site"
cp -R dist "$DIR/site"
sed -i '' "s#__HTPASSWD_FILE__#$DIR/htpasswd#" "$DIR/site/work/.htaccess"

M=/usr/libexec/apache2
cat > "$DIR/httpd.conf" <<EOF
ServerRoot "/usr"
Listen 127.0.0.1:$PORT
ServerName localhost
PidFile "$DIR/httpd.pid"
LoadModule mpm_prefork_module $M/mod_mpm_prefork.so
LoadModule unixd_module $M/mod_unixd.so
LoadModule authn_core_module $M/mod_authn_core.so
LoadModule authn_file_module $M/mod_authn_file.so
LoadModule authz_core_module $M/mod_authz_core.so
LoadModule authz_user_module $M/mod_authz_user.so
LoadModule authz_host_module $M/mod_authz_host.so
LoadModule auth_basic_module $M/mod_auth_basic.so
LoadModule rewrite_module $M/mod_rewrite.so
LoadModule headers_module $M/mod_headers.so
LoadModule dir_module $M/mod_dir.so
LoadModule mime_module $M/mod_mime.so
LoadModule log_config_module $M/mod_log_config.so
TypesConfig /private/etc/apache2/mime.types
ErrorLog "$DIR/error.log"
LogFormat "%>s %r" short
CustomLog "/dev/stdout" short
DocumentRoot "$DIR/site"
DirectoryIndex index.html
<Directory "$DIR/site">
  AllowOverride All
  Require all granted
  # The public site's single-page fallback (the live server's own root
  # .htaccess does this); /work/ has its own rules in work/.htaccess.
  RewriteEngine On
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</Directory>
EOF

echo "Serving http://localhost:$PORT  (password pages: http://localhost:$PORT/work/)  Ctrl+C to stop"
exec /usr/sbin/httpd -X -f "$DIR/httpd.conf"

#!/bin/sh
set -e

cd /var/www/html

# Normalize APP_URL / FRONTEND_URL if host-only values are provided
if [ -n "$APP_URL" ] && ! echo "$APP_URL" | grep -qE '^https?://'; then
  export APP_URL="https://${APP_URL}"
fi
if [ -n "$FRONTEND_URL" ] && ! echo "$FRONTEND_URL" | grep -qE '^https?://'; then
  export FRONTEND_URL="https://${FRONTEND_URL}"
fi
if [ -z "$FRONTEND_URL" ] && [ -n "$APP_URL" ]; then
  export FRONTEND_URL="$APP_URL"
fi

php artisan config:clear || true
php artisan migrate --force

if [ "${RUN_SEEDER:-false}" = "true" ]; then
  php artisan db:seed --force || true
fi

php artisan config:cache || true
php artisan route:cache || true

exec "$@"

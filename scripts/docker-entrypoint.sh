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

# Ensure APP_KEY exists so artisan commands can run
if [ -z "$APP_KEY" ]; then
  echo "WARNING: APP_KEY is empty. Generating temporary key..."
  export APP_KEY="$(php artisan key:generate --force --show 2>/dev/null || true)"
fi

php artisan config:clear || true

# Retry migrations briefly while DB becomes ready
i=1
while [ "$i" -le 10 ]; do
  if php artisan migrate --force; then
    break
  fi
  echo "Migration attempt $i failed, retrying in 3s..."
  i=$((i + 1))
  sleep 3
done

if [ "${RUN_SEEDER:-false}" = "true" ]; then
  php artisan db:seed --force || true
fi

php artisan config:cache || true
php artisan route:cache || true

exec "$@"

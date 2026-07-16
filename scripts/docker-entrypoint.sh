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

# Support Neon/Railway connection URL aliases
if [ -n "$DATABASE_URL" ] && [ -z "$DB_URL" ]; then
  export DB_URL="$DATABASE_URL"
fi

# Safer defaults for Railway (Sanctum uses tokens, not DB sessions)
export CACHE_STORE=file
export SESSION_DRIVER=file
export QUEUE_CONNECTION="${QUEUE_CONNECTION:-sync}"
export LOG_CHANNEL="${LOG_CHANNEL:-stderr}"

php artisan config:clear || true
php artisan cache:clear || true
php artisan route:clear || true

echo "DB_HOST=${DB_HOST:-}"
echo "DB_DATABASE=${DB_DATABASE:-}"
echo "DB_USERNAME=${DB_USERNAME:-}"

if [ -n "$DB_HOST" ] || [ -n "$DB_URL" ]; then
  echo "Running database migrations..."
  migrated=0
  i=1
  while [ "$i" -le 20 ]; do
    if php artisan migrate --force --no-interaction; then
      echo "Migrations completed."
      migrated=1
      break
    fi
    echo "Migration attempt $i failed, retrying in 3s..."
    i=$((i + 1))
    sleep 3
  done

  if [ "$migrated" -ne 1 ]; then
    echo "ERROR: migrations failed after retries"
    php artisan migrate --force --no-interaction || true
  fi

  if [ "${RUN_SEEDER:-false}" = "true" ]; then
    echo "Running database seeder..."
    php artisan db:seed --force --no-interaction || true
  fi
else
  echo "WARNING: DB_HOST/DB_URL not set. Skipping migrations."
fi

php artisan config:cache || true

exec "$@"

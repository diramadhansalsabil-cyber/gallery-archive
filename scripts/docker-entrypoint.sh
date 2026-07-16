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

# Safer defaults for Railway (Sanctum uses tokens, not DB sessions)
export CACHE_STORE=file
export SESSION_DRIVER=file
export QUEUE_CONNECTION="${QUEUE_CONNECTION:-sync}"
export LOG_CHANNEL="${LOG_CHANNEL:-stderr}"

# Support Neon/Railway connection URL aliases
if [ -n "$DATABASE_URL" ] && [ -z "$DB_URL" ]; then
  export DB_URL="$DATABASE_URL"
fi

php artisan config:clear || true
php artisan cache:clear || true

if [ -n "$DB_HOST" ] || [ -n "$DB_URL" ] || [ -n "$DATABASE_URL" ]; then
  echo "Running database migrations..."
  i=1
  while [ "$i" -le 15 ]; do
    if php artisan migrate --force; then
      echo "Migrations completed."
      break
    fi
    echo "Migration attempt $i failed, retrying in 3s..."
    i=$((i + 1))
    sleep 3
  done

  if [ "${RUN_SEEDER:-false}" = "true" ]; then
    echo "Running database seeder..."
    php artisan db:seed --force || true
  fi
else
  echo "WARNING: DB_HOST/DB_URL not set. Skipping migrations."
fi

php artisan config:cache || true
# Avoid route:cache issues; controller routes are fine but keep it optional
php artisan route:clear || true

exec "$@"

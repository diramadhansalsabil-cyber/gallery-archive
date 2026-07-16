# Multi-stage: build React SPA, then run Laravel (all-in-one deploy)

FROM node:22-bookworm-slim AS frontend
WORKDIR /app/frontend
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY frontend/ ./
ENV VITE_API_URL=/api
ENV VITE_APP_NAME="Gallery Archive"
ENV NODE_OPTIONS="--max-old-space-size=1024"
# Skip tsc in Docker to reduce memory; Vite still type-checks during transform
RUN npx vite build

FROM composer:2 AS vendor
WORKDIR /app
COPY backend/composer.json backend/composer.lock ./
RUN composer install \
    --no-dev \
    --no-scripts \
    --no-autoloader \
    --prefer-dist \
    --ignore-platform-reqs \
    --no-interaction
COPY backend/ ./
RUN composer dump-autoload --optimize --no-dev --no-interaction

FROM php:8.3-cli-bookworm

RUN apt-get update && apt-get install -y --no-install-recommends \
    libpq-dev \
    libzip-dev \
    zlib1g-dev \
    unzip \
    git \
    && docker-php-ext-configure zip \
    && docker-php-ext-install -j$(nproc) pdo_pgsql zip \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /var/www/html

COPY --from=vendor /app /var/www/html
COPY --from=frontend /app/frontend/dist/assets /var/www/html/public/assets
COPY --from=frontend /app/frontend/dist/index.html /var/www/html/public/spa.html
COPY --from=frontend /app/frontend/dist/favicon.svg /var/www/html/public/favicon.svg

RUN mkdir -p \
      storage/framework/cache \
      storage/framework/sessions \
      storage/framework/views \
      storage/logs \
      bootstrap/cache \
    && chmod -R ug+rwx storage bootstrap/cache

COPY scripts/docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN sed -i 's/\r$//' /usr/local/bin/docker-entrypoint.sh \
    && chmod +x /usr/local/bin/docker-entrypoint.sh

ENV APP_ENV=production
ENV APP_DEBUG=false
ENV LOG_CHANNEL=stderr
ENV CACHE_STORE=file
ENV SESSION_DRIVER=file
ENV QUEUE_CONNECTION=sync

EXPOSE 8000

ENTRYPOINT ["/usr/local/bin/docker-entrypoint.sh"]
CMD ["sh", "-c", "php artisan serve --host=0.0.0.0 --port=${PORT:-8000}"]

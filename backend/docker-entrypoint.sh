#!/bin/sh
set -e

# ---- Wait for PostgreSQL to accept connections ----
echo "Waiting for database..."
MAX_RETRIES=30
RETRY=0
until node -e "
const { Client } = require('pg');
const c = new Client({ connectionString: process.env.DATABASE_URL });
c.connect().then(() => c.end()).catch(() => { process.exit(1); });
" 2>/dev/null; do
  RETRY=$((RETRY + 1))
  if [ "$RETRY" -ge "$MAX_RETRIES" ]; then
    echo "ERROR: Database not reachable after $MAX_RETRIES attempts. Exiting."
    exit 1
  fi
  echo "  DB not ready yet (attempt $RETRY/$MAX_RETRIES). Retrying in 2s..."
  sleep 2
done
echo "Database is ready."

echo "Running migrations..."
npx prisma migrate deploy

echo "Starting application..."
exec node dist/main.js

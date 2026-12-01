#!/bin/bash
set -e

echo "[$(date '+%F %T')] Starting deploy..."
cd /opt/technik-lanz

git pull origin main
# Erst bauen, dann umschalten: die Seite bleibt während des Builds erreichbar.
docker compose build --no-cache
docker compose up -d

echo "[$(date '+%F %T')] Deploy finished."

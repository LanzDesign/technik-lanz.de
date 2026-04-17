#!/bin/bash
set -e

echo "[2026-04-17 13:38:45] Starting deploy..."
cd /opt/technik-lanz

git pull origin main
docker compose down
docker compose build --no-cache
docker compose up -d

echo "[2026-04-17 13:38:45] Deploy finished."

#!/usr/bin/env sh

set -eu

ROOT_DIR=$(CDPATH= cd -- "$(dirname "$0")/.." && pwd)

cd "$ROOT_DIR"

echo "==> Rebuilding image and recreating container"
docker compose up -d --build --force-recreate

echo "==> Cleaning dangling Docker images"
sh ./scripts/docker-cleanup.sh

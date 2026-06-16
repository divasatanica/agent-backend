#!/usr/bin/env sh

set -eu

echo "==> Removing dangling Docker images"
docker image prune -f

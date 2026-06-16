#!/usr/bin/env sh

set -eu

ROOT_DIR=$(CDPATH= cd -- "$(dirname "$0")/.." && pwd)
IMAGE_NAME="${IMAGE_NAME:-agent-backend}"
IMAGE_TAG="${IMAGE_TAG:-latest}"

cd "$ROOT_DIR"

echo "==> Building Docker image ${IMAGE_NAME}:${IMAGE_TAG}"
echo "    client assets will be built inside the image, server TS runs directly on Bun"

docker build -t "${IMAGE_NAME}:${IMAGE_TAG}" -f "${ROOT_DIR}/Dockerfile" "${ROOT_DIR}"

# agent-backend

## Build

Install dependencies once:

```bash
npm ci
```

Build both applications from the project root:

```bash
npm run build
```

## Docker

Project-level Docker packaging script:

```bash
npm run docker:build
```

This script runs the full client + server build first, then builds the image.

Run the container with the required host port mapping and data volume:

```bash
npm run docker:run
```

Rebuild the image and replace the running container in one step:

```bash
npm run docker:deploy
```

This is the recommended update command after code changes. It will rebuild the image, stop and replace the old container, keep mounted `/data` contents intact, and then remove dangling Docker images left behind by the rebuild.

Before running `docker:run` or `docker:deploy`, make sure the host data directory exists and is shared with Docker Desktop:

```bash
mkdir -p /Users/coma/mac-server/data
```

If you want to use a different host path temporarily, override it when starting compose:

```bash
HOST_DATA_DIR=/your/local/data npm run docker:deploy
```

The compose setup will:

- expose container port `3001` to host port `3001`
- mount `${HOST_DATA_DIR:-/Users/coma/mac-server/data}` to `/data`

Useful commands:

```bash
npm run docker:down
npm run docker:cleanup
docker compose logs -f
```

# agent-backend

## Build

Install dependencies once:

```bash
bun install
```

Build the client and type-check the server from the project root:

```bash
bun run build
```

Run the backend directly from TypeScript with Bun:

```bash
bun run start
```

## Docker

Project-level Docker packaging script:

```bash
npm run docker:build
```

This script builds the client inside Docker and starts the server with Bun directly from `server/src/index.ts`, so there is no server-side TypeScript compile step.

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

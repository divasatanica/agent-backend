FROM oven/bun:1.3.13 AS base

WORKDIR /app

RUN apt-get update \
    && apt-get install -y --no-install-recommends python3 make g++ \
    && rm -rf /var/lib/apt/lists/*

FROM base AS deps

WORKDIR /app

COPY package.json bun.lock ./
COPY client/package.json ./client/package.json
COPY server/package.json ./server/package.json

RUN bun install --frozen-lockfile

FROM deps AS builder

COPY . .

RUN bun run build:client

FROM base AS production-deps

WORKDIR /app

COPY package.json bun.lock ./
COPY client/package.json ./client/package.json
COPY server/package.json ./server/package.json

RUN bun install --frozen-lockfile --production

FROM oven/bun:1.3.13 AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3001
ENV SQLITE_DB_PATH=/data/tg-bot.db

RUN mkdir -p /data /app/client /app/server

COPY --from=production-deps /app/node_modules ./node_modules
COPY --from=production-deps /app/package.json ./package.json
COPY --from=production-deps /app/bun.lock ./bun.lock
COPY --from=production-deps /app/client/package.json ./client/package.json
COPY --from=production-deps /app/server/package.json ./server/package.json
COPY --from=builder /app/client/dist ./client/dist
COPY server/src ./server/src
COPY server/tsconfig.json ./server/tsconfig.json
COPY tsconfig.base.json ./tsconfig.base.json

EXPOSE 3001

CMD ["bun", "run", "server/src/index.ts"]

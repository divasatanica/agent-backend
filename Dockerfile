FROM node:22-bookworm-slim AS deps

WORKDIR /app

COPY package.json package-lock.json ./
COPY client/package.json ./client/package.json
COPY server/package.json ./server/package.json

RUN npm ci

FROM deps AS builder

COPY . .

RUN npm run build

FROM deps AS production-deps

RUN npm prune --omit=dev --workspaces

FROM node:22-bookworm-slim AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3001
ENV SQLITE_DB_PATH=/data/tg-bot.db

RUN mkdir -p /data /app/client /app/server

COPY --from=production-deps /app/node_modules ./node_modules
COPY --from=production-deps /app/package.json ./package.json
COPY --from=production-deps /app/package-lock.json ./package-lock.json
COPY --from=production-deps /app/client/package.json ./client/package.json
COPY --from=production-deps /app/server/package.json ./server/package.json
COPY --from=builder /app/client/dist ./client/dist
COPY --from=builder /app/server/dist ./server/dist

EXPOSE 3001

CMD ["node", "server/dist/index.js"]

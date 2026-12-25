FROM oven/bun:1 AS base
WORKDIR /app

# --- Install dependencies ---
FROM base AS install
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --ignore-scripts

# --- Build ---
FROM install AS build
COPY panda.config.ts tsconfig.json vite.config.ts ./
COPY public public
COPY scripts scripts
COPY src src
RUN bun run build

# --- Release ---
# The site is plain files by now. All it needs is the server, which has no dependencies.
FROM base AS release
COPY tsconfig.json ./
COPY src/server src/server
COPY --from=build /app/dist/client dist/client

ARG PORT=1305
ENV NODE_ENV=production
ENV PORT=$PORT
EXPOSE $PORT

USER bun
CMD ["bun", "src/server/index.ts"]

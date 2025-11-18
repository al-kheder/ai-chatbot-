# Builder stage: install deps and build the client
FROM ghcr.io/oven-sh/bun:latest AS builder
WORKDIR /app

# Copy the entire repo (node_modules is ignored via .dockerignore)
COPY . .

# Install dependencies for both workspaces
RUN bun install

# Build the client so the static assets are ready
RUN bun run --cwd packages/client build

# Runtime stage: use the same Bun image to keep things simple
FROM ghcr.io/oven-sh/bun:latest
WORKDIR /app

# Copy everything from the builder stage (includes node_modules, dist, etc.)
COPY --from=builder /app .

ENV NODE_ENV=production
EXPOSE 3000 5173

# Start both backend and frontend using the root script (uses concurrently)
CMD ["bun", "run", "index.ts"]

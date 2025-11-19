# fullstack-ai-powerd-app

This repository holds a full-stack AI chatbot demo powered by Bun, Express, and Vite (React). It uses a shared workspace layout:

- `packages/server`: Express API that proxies OpenAI responses and reads local prompt templates.
- `packages/client`: Vite/React SPA with chat UI, built with React 19, React Hook Form, and Tailwind-style utilities.

## Getting started locally

```bash
# install every workspace dependency
bun install

# run both server + client with the provided entry point
bun run index.ts
```

The root `index.ts` uses `concurrently` to start `bun run dev` inside `packages/server` and `packages/client` simultaneously.

### Environment variables

Copy `packages/server/.env.example` to `.env` and set the following:

- `OPENAI_API_KEY`: required OpenAI key for the backend.

You can also add extra vars for Bun/Express as needed.

## Running the client alone

```bash
cd packages/client
bun run dev # adds --host 0.0.0.0 already to the script so it can be exposed externally
```

## Running the server alone

```bash
cd packages/server
bun run dev
```

The server listens on port `3000` and exposes `/api/chat` plus a health endpoint `/api/hello`.

## Production build

```bash
bun run --cwd packages/client build
```

Serve the generated static assets (from `packages/client/dist`) either through the Express server or via a static file host/NGINX.

## Docker deployment

1. Build the image:

    ```bash
    docker build -t ai-power-app .
    ```

2. Run the container (ensure `.env` sits at repo root):

    ```bash
    docker run -d \
      --name ai-power-app \
      -p 3000:3000 \
      -p 5173:5173 \
      --env-file .env \
      ai-power-app
    ```

3. Allow ports through the VPS firewall (example using `ufw`):

    ```bash
    sudo ufw allow 5173/tcp
    sudo ufw allow 3000/tcp
    ```

4. Browse the app via `http://<your-vps-ip>:5173` and hit the API on port `3000`.

The Dockerfile uses Bun’s official image to install dependencies, build the client, and run `index.ts` in production mode.

## Next steps

- Consider fronting the services with NGINX and TLS if you need a secure domain.
- Add monitoring/logging for the OpenAI responses if you expect production traffic.

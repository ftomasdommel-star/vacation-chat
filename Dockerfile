# syntax=docker/dockerfile:1

FROM node:22.21.1-bookworm

WORKDIR /testbed

# Copy all project files into /testbed
COPY . .

# Install all dependencies (use lockfile if available, otherwise regular install)
RUN if [ -f package-lock.json ]; then npm ci; \
    elif [ -f yarn.lock ]; then yarn install --frozen-lockfile; \
    elif [ -f pnpm-lock.yaml ]; then corepack enable && pnpm install --frozen-lockfile; \
    else npm install; \
    fi

# Set permissions
RUN chmod -R 777 /testbed

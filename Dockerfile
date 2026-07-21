# Playwright base image: bundles Node.js, the browsers and every system
# dependency, pinned to the same version as @playwright/test in package.json.
# Keep this tag in sync with that version.
FROM mcr.microsoft.com/playwright:v1.57.0-jammy

WORKDIR /app

# Install dependencies first so this layer is cached until the lockfile changes.
COPY package.json package-lock.json ./
RUN npm ci

# Copy the rest of the project (see .dockerignore for what is excluded).
COPY . .

# Defaults for a containerised run — override any of them with `docker run -e`.
# environments/.env is intentionally NOT copied into the image; configure via env.
ENV BASE_URL=https://stage.allright.com \
    LOG_LEVEL=info \
    TEST_TIMEOUT_IN_MINUTES=10 \
    CI=true

# Run the tests by default. Anything after the image name is forwarded to
# Playwright, e.g.  docker run --rm all-right-tests --grep "SMOKE_1"
ENTRYPOINT ["npx", "playwright", "test"]

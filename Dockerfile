# check=skip=CopyIgnoredFile

# Base
FROM node:24-slim AS base
ENV NEXT_TELEMETRY_DISABLED=1

# Dependencies
FROM base AS deps
WORKDIR /app

# Dependency files
COPY package.json ./
# COPY .npmrc ./ # Not using .npmrc anymore
COPY src/server/prisma ./src/server/prisma

# Install openssl for Prisma, Git, and Libvips (required for Sharp)
RUN apt-get update && apt-get install -y openssl ca-certificates git libvips-dev && rm -rf /var/lib/apt/lists/*

# Install dependencies using Yarn (Default Registry)
# Yarn is faster and more reliable than npm
RUN yarn config set registry https://registry.yarnpkg.com/
RUN yarn config set network-timeout 1000000
RUN yarn install

# Rebuild Sharp for Linux (fixes libvips-cpp.so missing error)
# Use mirror via ENV for binary download safety
ENV SHARP_BINARY_HOST=https://npmmirror.com/mirrors/sharp
ENV SHARP_LIBVIPS_BINARY_HOST=https://npmmirror.com/mirrors/sharp-libvips
# Force install sharp to ensure Linux binaries
RUN npm install --force sharp


# Builder
FROM base AS builder
WORKDIR /app

# Deployment type marker
ENV NEXT_PUBLIC_DEPLOYMENT_TYPE=docker
# Set build type to standalone
ENV BIG_AGI_BUILD=standalone

# Optional build version arguments at build time
ARG NEXT_PUBLIC_BUILD_HASH
ENV NEXT_PUBLIC_BUILD_HASH=${NEXT_PUBLIC_BUILD_HASH}
ARG NEXT_PUBLIC_BUILD_REF_NAME
ENV NEXT_PUBLIC_BUILD_REF_NAME=${NEXT_PUBLIC_BUILD_REF_NAME}

# Optional argument to configure GA4 at build time
ARG NEXT_PUBLIC_GA4_MEASUREMENT_ID
ENV NEXT_PUBLIC_GA4_MEASUREMENT_ID=${NEXT_PUBLIC_GA4_MEASUREMENT_ID}

# Optional argument to configure PostHog at build time
ARG NEXT_PUBLIC_POSTHOG_KEY
ENV NEXT_PUBLIC_POSTHOG_KEY=${NEXT_PUBLIC_POSTHOG_KEY}

# Optional argument to configure Google Drive Picker at build time
ARG NEXT_PUBLIC_GOOGLE_DRIVE_CLIENT_ID
ENV NEXT_PUBLIC_GOOGLE_DRIVE_CLIENT_ID=${NEXT_PUBLIC_GOOGLE_DRIVE_CLIENT_ID}

# Install libvips (Sharp needs it at build time) and git
RUN apt-get update && apt-get install -y libvips-dev git && rm -rf /var/lib/apt/lists/*

# Copy development deps and source
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build the application
ENV NODE_ENV=production
RUN yarn run build

# Runner
FROM base AS runner
WORKDIR /app

# As user
RUN addgroup --system --gid 1001 nodejs \
    && adduser --system --uid 1001 nextjs \
    && apt-get update && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Automatically leverage output traces to reduce image size
# Note: next.config.ts sets distDir='dist' when BIG_AGI_BUILD=standalone
COPY --from=builder --chown=nextjs:nodejs /app/dist/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/dist/static ./dist/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

# Minimal ENV for production
ENV NODE_ENV=production
ENV PORT=3000

# Run as non-root user
USER nextjs

EXPOSE 3000

# Start the application
CMD ["node", "server.js"]

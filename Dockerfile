FROM node:22-alpine AS base
WORKDIR /repo
ENV NEXT_TELEMETRY_DISABLED=1

FROM base AS deps
COPY package.json package-lock.json ./
COPY apps/landing/package.json apps/landing/
COPY apps/portal/package.json apps/portal/
COPY packages/api-client/package.json packages/api-client/
COPY packages/types/package.json packages/types/
COPY packages/ui/package.json packages/ui/
COPY packages/utils/package.json packages/utils/
RUN npm ci --no-audit --no-fund

FROM deps AS builder
ARG APP
RUN test "$APP" = "landing" || test "$APP" = "portal"
COPY . .
RUN npm run build --workspace "@suqasa/${APP}"

FROM node:22-alpine AS runtime
ARG APP
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    HOSTNAME=0.0.0.0 \
    PORT=3000 \
    APP=${APP}
WORKDIR /app
COPY --from=builder --chown=node:node /repo/apps/${APP}/.next/standalone ./
COPY --from=builder --chown=node:node /repo/apps/${APP}/.next/static ./apps/${APP}/.next/static
COPY --from=builder --chown=node:node /repo/apps/${APP}/public ./apps/${APP}/public
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
    CMD wget -q --spider http://127.0.0.1:3000/ || exit 1
CMD ["sh", "-c", "exec node apps/${APP}/server.js"]

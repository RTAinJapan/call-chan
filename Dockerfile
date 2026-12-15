FROM node:26-slim AS base
WORKDIR /usr/src/app

# 本番用の依存パッケージ
FROM base AS production-dependencies
COPY package*.json ./
RUN npm ci --omit=dev

# ビルド
FROM base AS build
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Run app
FROM base AS app
ENV NODE_ENV=production
COPY package*.json ./
COPY --from=production-dependencies /usr/src/app/node_modules ./node_modules
COPY --from=build /usr/src/app/build ./build
CMD [ "npm", "run", "start" ]

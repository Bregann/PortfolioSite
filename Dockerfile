# portfoliosite: the static site served by nginx. The TypeScript is compiled here, so dist/ isn't committed.

FROM node:26-slim AS build
WORKDIR /src
COPY package.json package-lock.json ./
RUN npm ci
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

# Runs as a normal user and listens on 8080, like the other web images
FROM nginxinc/nginx-unprivileged:alpine AS final
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html styles.css /usr/share/nginx/html/
COPY assets /usr/share/nginx/html/assets
COPY --from=build /src/dist /usr/share/nginx/html/dist
EXPOSE 8080

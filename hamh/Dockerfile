ARG BUILD_FROM=ghcr.io/t0bst4r/home-assistant-matter-hub-addon:3.0.4
FROM $BUILD_FROM
COPY cli.js /usr/local/lib/node_modules/home-assistant-matter-hub/dist/backend/cli.js
RUN chmod +x /usr/local/lib/node_modules/home-assistant-matter-hub/dist/backend/cli.js

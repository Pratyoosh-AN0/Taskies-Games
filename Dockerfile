# Website mode. Rooms live in memory, so run exactly one instance.
FROM node:22-alpine
WORKDIR /app
COPY server.js package.json ./
COPY public ./public
ENV PUBLIC=1 PORT=8080 PROXY_HOPS=1
EXPOSE 8080
USER node
CMD ["node", "server.js"]

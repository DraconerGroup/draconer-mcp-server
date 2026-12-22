FROM node:22-slim

LABEL org.opencontainers.image.source="https://github.com/DraconerGroup/draconer-mcp-server" \
      org.opencontainers.image.description="Official zero-dependency MCP STDIO-to-Streamable-HTTP bridge for Draconer Personalized Gifts (27,000+ designs, 18 read-only tools)." \
      org.opencontainers.image.licenses="MIT"

WORKDIR /app
ENV NODE_ENV=production
ENV HOME=/home/node
ENV npm_config_cache=/home/node/.npm

RUN mkdir -p /home/node/.npm /app/src && chown -R node:node /home/node /app

COPY --chown=node:node package.json LICENSE SECURITY.md README.md glama.json server.json ./
COPY --chown=node:node src/index.mjs ./src/index.mjs

USER node

CMD ["node", "src/index.mjs"]

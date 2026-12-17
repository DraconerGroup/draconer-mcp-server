FROM node:22-alpine

WORKDIR /app
ENV NODE_ENV=production

COPY package.json LICENSE SECURITY.md README.md glama.json server.json ./
COPY src/index.mjs ./src/index.mjs

USER node

ENTRYPOINT ["node", "src/index.mjs"]

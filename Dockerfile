FROM node:26-alpine
WORKDIR /app
COPY package.json ./
COPY src/ ./src/
COPY public/ ./public/
EXPOSE 3100
CMD ["node", "src/server.js"]
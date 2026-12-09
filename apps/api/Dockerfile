FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY prisma ./prisma
RUN npx prisma generate
COPY src ./src
COPY scripts ./scripts
COPY test ./test
EXPOSE 4000
CMD ["sh", "-c", "npx prisma db push && node src/server.js"]

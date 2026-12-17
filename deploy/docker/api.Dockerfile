FROM node:22-alpine

WORKDIR /app
COPY FoodieHub/backend/foodiehub-api/package*.json ./
RUN npm install --omit=dev
COPY FoodieHub/backend/foodiehub-api/src ./src

ENV NODE_ENV=production
ENV PORT=5000
EXPOSE 5000

USER node
CMD ["node", "src/server.js"]


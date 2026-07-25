FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

ENV PORT=3000
ENV APP_MESSAGE='Hello from Docker'

EXPOSE 3000

CMD ["node", "index.js"]
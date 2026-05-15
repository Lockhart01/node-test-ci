FROM node:18-alpine

WORKDIR /usr/src/app

# Install only production dependencies to keep image small
COPY package*.json ./
RUN npm install --production

# Copy app source
COPY . .

EXPOSE 3000

ENV NODE_ENV=production

CMD ["node", "index.js"]

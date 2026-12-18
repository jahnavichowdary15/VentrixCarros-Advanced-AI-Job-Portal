# VentrixCarros backend (Node.js + Express + Prisma/MySQL)
FROM node:22-slim

# Prisma's query engine needs OpenSSL.
RUN apt-get update \
  && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Install dependencies first so Docker can cache this layer.
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts && npm install --no-save prisma@6.19.3

# Copy the app and generate the Prisma client.
COPY . .
RUN npx prisma generate \
  && mkdir -p uploads/profile-photos \
  && chown -R node:node /app

ENV NODE_ENV=production
ENV PORT=5000
EXPOSE 5000

# Run as a non-root user.
USER node

# Apply pending database migrations, then start the API.
CMD ["sh", "-c", "npx prisma migrate deploy && node server.js"]

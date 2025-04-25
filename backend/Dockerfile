# Stage 1: Build
FROM node:23-slim AS backend-builder

WORKDIR /backend

# Copy only package files first to cache npm install
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy full app code (including prisma folder) AFTER install
COPY . .

# Generate Prisma client (after schema is copied)
RUN npx prisma generate

# Optional: Run build if using TS or build step
RUN npm run build


# Stage 2: Final container
FROM node:23

WORKDIR /currentBackend

# Copy from builder stage
COPY --from=backend-builder /backend /currentBackend

# Expose app port
EXPOSE 8100

# Start app
CMD ["npm", "start"]

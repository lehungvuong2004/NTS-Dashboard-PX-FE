# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Build args - truyền khi docker build: --build-arg VITE_TEN_DON_VI="Phường Bình Hưng Hòa"
ARG VITE_TEN_DON_VI="Phường ABC"
# ARG VITE_TEN_DON_VI="Phường Bình Hưng Hòa"
ENV VITE_TEN_DON_VI=$VITE_TEN_DON_VI

# Copy package files
COPY package.json package-lock.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build the application (Vite đọc env từ ENV)
RUN npm run build

# Production stage
FROM node:20-alpine

WORKDIR /app

# Install serve to run the production build
RUN npm install -g serve

# Copy built application from builder stage
COPY --from=builder /app/dist ./dist

# Expose port
EXPOSE 3000

# Start the application
CMD ["serve", "-s", "dist", "-l", "3000"]

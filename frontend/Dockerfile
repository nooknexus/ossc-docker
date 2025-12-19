# Stage 1: Build the application
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package.json and package-lock.json if available
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Build the application (Static Export)
# Ensure next.config.js has output: 'export'
RUN npm run build

# Stage 2: Serve the static files
FROM nginx:alpine

# Copy the build output to Nginx html directory
# Next.js static export defaults to 'out' directory
COPY --from=builder /app/out /usr/share/nginx/html

# Copy custom Nginx configuration if needed
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

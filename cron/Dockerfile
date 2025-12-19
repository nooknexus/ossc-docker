FROM node:18-alpine

WORKDIR /app

# Install PM2 globally
RUN npm install pm2 -g

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy application source
COPY . .

# Start PM2 with ecosystem file
CMD ["pm2-runtime", "ecosystem.config.js"]

#!/bin/bash

# Stop on error
set -e

echo "Starting build process..."

# Build the Docker images
# This triggers the build steps in each Dockerfile (e.g., 'npm run build' for frontend)
docker-compose build

echo "Build complete! You can now start the services using:"
echo "docker-compose up -d"

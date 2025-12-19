# OSSC FDA Application

This project is a microservices-based application orchestrated using Docker Compose. It consists of a Next.js frontend, Express.js backend, MongoDB database, MinIO file storage, and a scheduled task service.

## Services

- **Frontend**: Next.js 13.4.13 (Static Export) served via Nginx, accessible at port `3000`.
- **Backend API**: Express.js server on Node.js 18, accessible at port `3001`.
- **Database**: MongoDB (NoSQL) for storing application data.
- **File Storage**: MinIO (S3-compatible) for storing media files.
- **Cron Service**: Node.js service using PM2 to run daily scheduled tasks (e.g., notifications at 18:00).

## Prerequisites

- [Docker](https://www.docker.com/get-started)
- [Docker Compose](https://docs.docker.com/compose/install/)

## Getting Started

1.  **Clone the repository** (if you haven't already):
    ```bash
    git clone <repository-url>
    cd osscFDA
    ```

2.  **Build the Project**:
    You can use the provided build script to build the Docker images:
    ```bash
    ./build.sh
    ```

3.  **Start the services**:
    ```bash
    docker-compose up -d
    ```

4.  **Access the application**:
    - **Frontend**: [http://localhost:3000](http://localhost:3000)
    - **Backend API**: [http://localhost:3001](http://localhost:3001)
    - **MinIO Console**: [http://localhost:9001](http://localhost:9001)
        - Username: `minioadmin`
        - Password: `minioadmin`

## Project Structure

```
.
├── docker-compose.yml       # Main Docker orchestration file
├── frontend/                # Next.js frontend code
│   ├── Dockerfile           # Multi-stage Dockerfile (Build -> Nginx)
│   └── nginx.conf           # Nginx configuration
├── backend/                 # Express.js backend code
│   └── Dockerfile           # Backend Dockerfile
└── cron/                    # Scheduled tasks service
    ├── Dockerfile           # Cron service Dockerfile
    ├── ecosystem.config.js  # PM2 configuration for schedules
    └── notification.js      # Script to run daily
```

## Configuration

### Environment Variables
Environment variables (Database URIs, API keys) are defined in `docker-compose.yml`.

### Scheduled Tasks
The `cron` service uses [PM2](https://pm2.keymetrics.io/) to manage scheduled tasks.
- **Schedule**: Defined in `cron/ecosystem.config.js`. Default is `0 18 * * *` (Every day at 18:00).
- **Script**: `cron/notification.js`.

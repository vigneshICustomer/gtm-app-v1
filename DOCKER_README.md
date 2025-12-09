# Docker Setup for GTMCApp

This project uses Docker Compose to run both the frontend and backend services together.

## Prerequisites

- Docker installed on your system
- Docker Compose installed on your system

## Services

- **Frontend (client_v4)**: Runs on port `3003`
- **Backend**: Runs on port `3004`

## Quick Start

**IMPORTANT**: Run all docker-compose commands from the **root project directory** where the `docker-compose.yml` file is located:

```bash
# Navigate to the project root directory
cd /home/vigensh/development/iCustomer/gtmcapp-main

# Or if you're already in backend or client_v4, go up one level
cd ..
```

### Build and Start Both Services

```bash
# Make sure you're in the root directory (where docker-compose.yml is)
docker-compose up --build
```

This command will:
1. Build Docker images for both frontend and backend
2. Start both services
3. Frontend will be accessible at `http://localhost:3003`
4. Backend will be accessible at `http://localhost:3004`

### Start Services (without rebuild)

```bash
docker-compose up
```

### Start Services in Detached Mode (background)

```bash
docker-compose up -d
```

### View Logs

```bash
# View all logs
docker-compose logs

# View specific service logs
docker-compose logs backend
docker-compose logs frontend

# Follow logs in real-time
docker-compose logs -f
```

### Stop Services

```bash
# Stop services (containers remain)
docker-compose stop

# Stop and remove containers
docker-compose down

# Stop and remove containers, networks, and volumes
docker-compose down -v
```

### Rebuild a Specific Service

```bash
docker-compose up --build backend
docker-compose up --build frontend
```

## Development

The Docker setup includes volume mounts for live code reloading:
- Backend changes will automatically restart the server (via nodemon)
- Frontend changes will be hot-reloaded by Vite

## Environment Variables

- Backend: Set `PORT=3004` by default
- Frontend: Set `VITE_BACKEND_URL=http://localhost:3004` by default

To override environment variables, create a `.env` file in the root directory.

## Troubleshooting

### Ports Already in Use

If ports 3003 or 3004 are already in use, you can either:
1. Stop the process using those ports
2. Modify the ports in `docker-compose.yml`

### Container Won't Start

```bash
# Check container status
docker-compose ps

# View container logs for errors
docker-compose logs [service-name]

# Remove all containers and rebuild
docker-compose down
docker-compose up --build
```

### Clear Everything and Start Fresh

```bash
# Remove all containers, networks, volumes, and images
docker-compose down -v --rmi all
docker-compose up --build
```

## Accessing Services

- Frontend: http://localhost:3003
- Backend API: http://localhost:3004
- Backend API Documentation (Swagger): http://localhost:3004/api-docs

## Notes

- The `node_modules` directories are excluded from volume mounts for better performance
- Both services are connected via a custom Docker network (`gtmcapp-network`)
- The frontend service depends on the backend service and will wait for it to start
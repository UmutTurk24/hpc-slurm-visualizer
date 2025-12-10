# Docker Quick Reference

## Quick Start

### Using Docker Compose (Recommended)
```bash
# Build and start
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down

# Rebuild after code changes
docker-compose up -d --build
```

### Using Docker directly
```bash
# Build
docker build -t slurm-visualizer .

# Run
docker run -d -p 8080:80 --name slurm-visualizer slurm-visualizer

# View logs
docker logs -f slurm-visualizer

# Stop
docker stop slurm-visualizer
docker rm slurm-visualizer
```

## Access the Application

After starting the container, access the application at:
- **URL**: http://localhost:8080

## Container Management

### Check container status
```bash
docker ps
# or with docker-compose
docker-compose ps
```

### View container logs
```bash
docker logs slurm-visualizer
# or with docker-compose
docker-compose logs -f
```

### Execute commands in container
```bash
docker exec -it slurm-visualizer sh
```

### Stop and remove
```bash
# Docker
docker stop slurm-visualizer
docker rm slurm-visualizer

# Docker Compose
docker-compose down
```

## Production Deployment

### Custom Port
```bash
docker run -d -p 3000:80 --name slurm-visualizer slurm-visualizer
```

### Custom Domain/Network
Update `nginx.conf` server_name and use Docker networks or reverse proxy (nginx, traefik, etc.)

### Environment Variables
Currently, the application doesn't require environment variables, but you can add them:
```yaml
# docker-compose.yml
environment:
  - NODE_ENV=production
  - API_URL=https://api.example.com
```

## Troubleshooting

### Container won't start
```bash
# Check logs
docker logs slurm-visualizer

# Check if port is already in use
lsof -i :8080
```

### Rebuild after code changes
```bash
docker-compose up -d --build
```

### Clear Docker cache
```bash
docker system prune -a
```


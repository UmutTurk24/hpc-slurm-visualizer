# SLURM Job Usage Visualizer

- **File Upload**: Import SLURM export files (.txt, .csv)
- **Paste Data**: Direct paste of raw SLURM data
- **Sample Data**: Quick load of example data
- **Validation**: Comprehensive error reporting with line-by-line feedback

Input format: `JobID|JobName|User|State|ReqCPUS|ReqMem`

Example:
```
308915|GENLAB:Jupyter|student1@example.edu|RUNNING|16|32G
308916|GENLAB:Jupyter|student2@example.edu|RUNNING|16|32G
308917|PUB:Jupyter|student5@example.edu|RUNNING|2|2G
```


### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

## Docker Deployment

### Prerequisites
- Docker Engine 20.10+ or Docker Desktop
- Docker Compose (optional, for easier management)

### Build and Run with Docker

#### Using Docker directly:

```bash
# Build the image
docker build -t slurm-visualizer .

# Run the container
docker run -d -p 8080:80 --name slurm-visualizer slurm-visualizer
```

The application will be available at `http://localhost:8080`

#### Using Docker Compose:

```bash
# Build and start the container
docker-compose up -d

# View logs
docker-compose logs -f

# Stop the container
docker-compose down
```

The application will be available at `http://localhost:8080`

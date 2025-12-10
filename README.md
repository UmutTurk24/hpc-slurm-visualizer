# SLURM Job Usage Visualizer

An interactive web-based dashboard for visualizing SLURM cluster job usage metrics. Built for Senior HPC System Administrators to monitor and communicate compute resource allocation.

## Features

### Data Import
- **File Upload**: Import SLURM export files (.txt, .csv)
- **Paste Data**: Direct paste of raw SLURM data
- **Sample Data**: Quick load of example data
- **Validation**: Comprehensive error reporting with line-by-line feedback

### Visualizations

#### Required Charts (3)
1. **Total Requested Memory per JobName** - Bar chart showing sum of ReqMem (GB)
2. **Total Requested CPUs per JobName** - Bar chart showing sum of ReqCPUS
3. **Number of Jobs per JobName** - Bar chart showing job counts

#### Additional Charts (2)
4. **Job State Breakdown** - Stacked bar chart showing distribution of states (RUNNING, PENDING, etc.)
5. **Resource Scatter Plot** - ReqCPUS vs ReqMem scatter plot (colored by JobName)

### Data Format

Input format: `JobID|JobName|User|State|ReqCPUS|ReqMem`

Example:
```
308915|GENLAB:Jupyter|student1@example.edu|RUNNING|16|32G
308916|GENLAB:Jupyter|student2@example.edu|RUNNING|16|32G
308917|PUB:Jupyter|student5@example.edu|RUNNING|2|2G
```

### Aggregation Formulas

For each JobName *j*, let *R_j* = { *r* ∈ *R* | *r*.jobName = *j* }:

- **Total Memory**: MemTotal(*j*) = Σ_{*r* ∈ *R_j*} *r*.reqMemGb
- **Total CPUs**: CpuTotal(*j*) = Σ_{*r* ∈ *R_j*} *r*.reqCpus  
- **Job Count**: Count(*j*) = |*R_j*|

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

### Docker Image Details

- **Base Image**: Node.js 20 Alpine (builder) + Nginx Alpine (runtime)
- **Port**: 80 (mapped to 8080 on host)
- **Multi-stage build**: Optimized for production with minimal image size
- **Nginx configuration**: Includes SPA routing, gzip compression, and security headers

### Technologies

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Recharts** - Charting library
- **Vite** - Build tool and dev server

## Use Cases

### Analogy
Think of JobName groups like "departments" in a utility bill—memory and CPU totals show total resource usage per department, helping identify which groups consume the most resources.

### Concrete Scenario
Before a teaching week, import yesterday's SLURM `sacct` export. The dashboard shows `GENLAB:Jupyter` consuming 64GB and 32 cores across 2 notebooks—flagging likely orphaned interactive jobs. Drill down via scatter plot to see both request 32G/16 cores, still RUNNING; notify students and preemptively checkpoint to free capacity before scheduled maintenance.

## Data Processing

### Parsing
- Memory format: Supports `M` (MB), `G` (GB), `T` (TB) → normalized to GB
- Validation: Comprehensive error checking with detailed messages

### Best Practices
- Whitespace trimming
- Case normalization (state uppercase, user lowercase)
- Unit conversion and validation
- Defensive parsing with error collection
- Idempotent operations

## License

MIT


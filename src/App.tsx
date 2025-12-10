import { useState } from 'react';
import { FileImporter } from './components/FileImporter';
import { ErrorDisplay } from './components/ErrorDisplay';
import { MemoryChart } from './components/MemoryChart';
import { CpuChart } from './components/CpuChart';
import { JobCountChart } from './components/JobCountChart';
import { StateBreakdownChart } from './components/StateBreakdownChart';
import { ResourceScatterChart } from './components/ResourceScatterChart';
import { aggregateByJobName } from './utils/aggregator';
import { JobRow, ParseResult } from './types';
import './App.css';

function App() {
  const [jobRows, setJobRows] = useState<JobRow[]>([]);
  const [parseErrors, setParseErrors] = useState<ParseResult['errors']>([]);
  const [hasData, setHasData] = useState(false);

  const handleImport = (result: ParseResult) => {
    setJobRows(result.rows);
    setParseErrors(result.errors);
    setHasData(result.rows.length > 0);
  };

  const aggregations = hasData ? aggregateByJobName(jobRows) : [];

  return (
    <div className="app">
      <header className="app-header">
        <h1>Davidson College SLURM Usage Visualizer</h1>
        <p className="header-subtitle">
          Interactive dashboard for monitoring SLURM cluster resource allocation
        </p>
      </header>

      <main className="app-main">
        <FileImporter onImport={handleImport} />

        {parseErrors.length > 0 && (
          <ErrorDisplay errors={parseErrors} />
        )}

        {hasData && (
          <>
            <div className="stats-summary">
              <div className="stat-card">
                <div className="stat-value">{jobRows.length}</div>
                <div className="stat-label">Total Jobs</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{aggregations.length}</div>
                <div className="stat-label">Unique JobNames</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">
                  {jobRows.reduce((sum, r) => sum + r.reqMemGb, 0).toFixed(1)} GB
                </div>
                <div className="stat-label">Total Memory Requested</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">
                  {jobRows.reduce((sum, r) => sum + r.reqCpus, 0)}
                </div>
                <div className="stat-label">Total CPUs Requested</div>
              </div>
            </div>

            <div className="charts-grid">
              <MemoryChart data={aggregations} />
              <CpuChart data={aggregations} />
              <JobCountChart data={aggregations} />
              <StateBreakdownChart data={aggregations} />
              <ResourceScatterChart rows={jobRows} />
            </div>
          </>
        )}

        {!hasData && (
          <div className="empty-state">
            <p>Import SLURM job data to see visualizations</p>
            <p className="empty-hint">
              Use the "Load Sample Data" button to see an example, or upload your own SLURM export file.
            </p>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>
          Created by Umut Turk for Davidson College HPC System Administrators.
        </p>
      </footer>
    </div>
  );
}

export default App;


import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { JobRow } from '../types';
import { ChartCard } from './ChartCard';

interface ResourceScatterChartProps {
  rows: JobRow[];
}

export const ResourceScatterChart: React.FC<ResourceScatterChartProps> = ({ rows }) => {
  // Get unique job names for coloring
  const jobNames = Array.from(new Set(rows.map(r => r.jobName)));
  const jobNameColors: Record<string, string> = {};
  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4'];
  jobNames.forEach((name, idx) => {
    jobNameColors[name] = colors[idx % colors.length];
  });

  const chartData = rows.map(row => ({
    x: row.reqCpus,
    y: row.reqMemGb,
    jobName: row.jobName,
    state: row.state,
    jobId: row.jobId,
  }));

  return (
    <ChartCard
      title="Resource Usage Scatter Plot"
      description="ReqCPUS vs ReqMem for each job (colored by JobName, shows resource mix)"
    >
      <ResponsiveContainer width="100%" height={500}>
        <ScatterChart margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            type="number" 
            dataKey="x" 
            name="ReqCPUS" 
            label={{ value: 'Requested CPUs', position: 'insideBottom', offset: -5 }}
          />
          <YAxis 
            type="number" 
            dataKey="y" 
            name="ReqMem" 
            label={{ value: 'Requested Memory (GB)', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip 
            cursor={{ strokeDasharray: '3 3' }}
            content={({ active, payload }) => {
              if (active && payload && payload[0]) {
                const data = payload[0].payload;
                return (
                  <div className="scatter-tooltip">
                    <p><strong>JobID:</strong> {data.jobId}</p>
                    <p><strong>JobName:</strong> {data.jobName}</p>
                    <p><strong>State:</strong> {data.state}</p>
                    <p><strong>ReqCPUS:</strong> {data.x} cores</p>
                    <p><strong>ReqMem:</strong> {data.y} GB</p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Scatter name="Jobs" data={chartData} fill="#8884d8">
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={jobNameColors[entry.jobName]} />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
      <div className="scatter-legend">
        <p className="legend-title">JobName Colors:</p>
        <div className="legend-items">
          {jobNames.map(name => (
            <span key={name} className="legend-item">
              <span className="legend-color" style={{ backgroundColor: jobNameColors[name] }}></span>
              {name}
            </span>
          ))}
        </div>
      </div>
    </ChartCard>
  );
};


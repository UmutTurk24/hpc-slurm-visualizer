import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { JobAggregation } from '../types';
import { ChartCard } from './ChartCard';

interface StateBreakdownChartProps {
  data: JobAggregation[];
}

export const StateBreakdownChart: React.FC<StateBreakdownChartProps> = ({ data }) => {
  // Collect all unique states
  const allStates = new Set<string>();
  data.forEach(agg => {
    Object.keys(agg.states).forEach(state => allStates.add(state));
  });

  const stateColors: Record<string, string> = {
    RUNNING: '#10b981',
    PENDING: '#f59e0b',
    COMPLETED: '#3b82f6',
    FAILED: '#ef4444',
    CANCELLED: '#6b7280',
    TIMEOUT: '#ec4899',
  };

  // Transform data for stacked bar chart
  const chartData = data.map(agg => {
    const entry: any = { jobName: agg.jobName };
    Object.keys(agg.states).forEach(state => {
      entry[state] = agg.states[state];
    });
    return entry;
  });

  return (
    <ChartCard
      title="Job State Breakdown per JobName"
      description="Distribution of job states (RUNNING, PENDING, etc.) for each JobName"
    >
      <ResponsiveContainer width="100%" height={450}>
        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="jobName" 
            angle={-45} 
            textAnchor="end" 
            height={100}
            interval={0}
          />
          <YAxis label={{ value: 'Job Count', angle: -90, position: 'insideLeft' }} />
          <Tooltip />
          <Legend />
          {Array.from(allStates).map(state => (
            <Bar 
              key={state} 
              dataKey={state} 
              stackId="a" 
              fill={stateColors[state] || '#9ca3af'}
              name={state}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};


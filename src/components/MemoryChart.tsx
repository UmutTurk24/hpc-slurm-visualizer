import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { JobAggregation } from '../types';
import { ChartCard } from './ChartCard';

interface MemoryChartProps {
  data: JobAggregation[];
}

export const MemoryChart: React.FC<MemoryChartProps> = ({ data }) => {
  return (
    <ChartCard
      title="Total Requested Memory per JobName"
      description="Sum of ReqMem across all jobs for each JobName"
    >
      <ResponsiveContainer width="100%" height={450}>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="jobName" 
            angle={-45} 
            textAnchor="end" 
            height={100}
            interval={0}
          />
          <YAxis label={{ value: 'Memory (GB)', angle: -90, position: 'insideLeft' }} />
          <Tooltip 
            formatter={(value: number) => [`${value.toFixed(2)} GB`, 'Total Memory']}
            labelFormatter={(label) => `JobName: ${label}`}
          />
          <Bar dataKey="memTotalGb" fill="#3b82f6" name="Total Memory (GB)" />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};


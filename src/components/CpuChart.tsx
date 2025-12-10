import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { JobAggregation } from '../types';
import { ChartCard } from './ChartCard';

interface CpuChartProps {
  data: JobAggregation[];
}

export const CpuChart: React.FC<CpuChartProps> = ({ data }) => {
  return (
    <ChartCard
      title="Total Requested CPUs per JobName"
      description="Sum of ReqCPUS across all jobs for each JobName"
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
          <YAxis label={{ value: 'CPUs', angle: -90, position: 'insideLeft' }} />
          <Tooltip 
            formatter={(value: number) => [`${value} cores`, 'Total CPUs']}
            labelFormatter={(label) => `JobName: ${label}`}
          />
          <Bar dataKey="cpuTotal" fill="#10b981" name="Total CPUs" />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};


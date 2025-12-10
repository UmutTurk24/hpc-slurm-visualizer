import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { JobAggregation } from '../types';
import { ChartCard } from './ChartCard';

interface JobCountChartProps {
  data: JobAggregation[];
}

export const JobCountChart: React.FC<JobCountChartProps> = ({ data }) => {
  return (
    <ChartCard
      title="Number of Jobs per JobName"
      description="Count of jobs grouped by JobName"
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
          <YAxis label={{ value: 'Job Count', angle: -90, position: 'insideLeft' }} />
          <Tooltip 
            formatter={(value: number) => [`${value} jobs`, 'Count']}
            labelFormatter={(label) => `JobName: ${label}`}
          />
          <Bar dataKey="count" fill="#8b5cf6" name="Job Count" />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};


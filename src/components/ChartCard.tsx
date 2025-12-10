import React from 'react';

interface ChartCardProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

export const ChartCard: React.FC<ChartCardProps> = ({ title, description, children }) => {
  return (
    <div className="chart-card">
      <div className="chart-header">
        <h3>{title}</h3>
        {description && <p className="chart-description">{description}</p>}
      </div>
      <div className="chart-content">
        {children}
      </div>
    </div>
  );
};


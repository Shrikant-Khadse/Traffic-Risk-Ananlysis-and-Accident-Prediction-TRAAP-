import React from 'react';
import ProgressBar from './ProgressBar';

interface StatItem {
  label: string;
  value: number;
  percentage: number;
  color: 'green' | 'yellow' | 'red' | 'blue' | 'orange' | 'gray';
}

interface StatsCardProps {
  title: string;
  stats: StatItem[];
}

export default function StatsCard({ title, stats }: StatsCardProps) {
  const totalValue = stats.reduce((sum, stat) => sum + stat.value, 0);

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-100">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-1">{title}</h3>
        <p className="text-3xl font-bold text-gray-800">{totalValue.toLocaleString()}</p>
        <p className="text-sm text-gray-500">Total Incidents</p>
      </div>

      <div className="space-y-4">
        {stats.map((stat, index) => (
          <div key={index} className="group">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">{stat.label}</span>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-semibold text-gray-900">{stat.value}</span>
                <span className="text-xs text-gray-500">({stat.percentage}%)</span>
              </div>
            </div>
            <ProgressBar 
              percentage={stat.percentage} 
              color={stat.color}
              className="group-hover:scale-105 transition-transform duration-200"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
import React from 'react';

interface ProgressBarProps {
  percentage: number;
  color: 'green' | 'yellow' | 'red' | 'blue' | 'orange' | 'gray';
  className?: string;
}

const colorClasses = {
  green: 'bg-green-500',
  yellow: 'bg-yellow-500',
  red: 'bg-red-500',
  blue: 'bg-blue-500',
  orange: 'bg-orange-500',
  gray: 'bg-gray-500',
};

const backgroundColorClasses = {
  green: 'bg-green-100',
  yellow: 'bg-yellow-100',
  red: 'bg-red-100',
  blue: 'bg-blue-100',
  orange: 'bg-orange-100',
  gray: 'bg-gray-100',
};

export default function ProgressBar({ percentage, color, className = '' }: ProgressBarProps) {
  return (
    <div className={`w-full h-2 ${backgroundColorClasses[color]} rounded-full overflow-hidden ${className}`}>
      <div 
        className={`h-full ${colorClasses[color]} rounded-full transition-all duration-500 ease-out`}
        style={{ width: `${Math.min(percentage, 100)}%` }}
      />
    </div>
  );
}
import React from 'react';
import { BarChart3, TrendingUp } from 'lucide-react';

export default function TrafficChart() {
  const chartData = [
    { hour: '6AM', accidents: 12, risk: 35 },
    { hour: '8AM', accidents: 28, risk: 65 },
    { hour: '10AM', accidents: 18, risk: 45 },
    { hour: '12PM', accidents: 22, risk: 55 },
    { hour: '2PM', accidents: 15, risk: 40 },
    { hour: '4PM', accidents: 32, risk: 78 },
    { hour: '6PM', accidents: 45, risk: 89 },
    { hour: '8PM', accidents: 25, risk: 58 },
  ];

  const maxAccidents = Math.max(...chartData.map(d => d.accidents));
  const maxRisk = Math.max(...chartData.map(d => d.risk));

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Traffic Analysis</h3>
          <p className="text-sm text-gray-600">Accidents vs Risk Score by Hour</p>
        </div>
        <div className="flex items-center space-x-2 text-green-600">
          <TrendingUp size={20} />
          <span className="text-sm font-medium">+12% accuracy</span>
        </div>
      </div>

      <div className="space-y-4">
        {chartData.map((data, index) => (
          <div key={index} className="flex items-center space-x-4">
            <div className="w-12 text-xs font-medium text-gray-600">
              {data.hour}
            </div>
            
            {/* Accidents Bar */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-500">Accidents</span>
                <span className="text-xs font-medium text-gray-900">{data.accidents}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-orange-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${(data.accidents / maxAccidents) * 100}%` }}
                />
              </div>
            </div>

            {/* Risk Score Bar */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-500">Risk</span>
                <span className="text-xs font-medium text-gray-900">{data.risk}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-500 ${
                    data.risk >= 70 ? 'bg-red-500' : 
                    data.risk >= 40 ? 'bg-yellow-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${(data.risk / maxRisk) * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between text-sm">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
            <span className="text-gray-600">Accidents</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-gradient-to-r from-green-500 to-red-500 rounded-full"></div>
            <span className="text-gray-600">Risk Score</span>
          </div>
        </div>
        <BarChart3 size={16} className="text-gray-400" />
      </div>
    </div>
  );
}
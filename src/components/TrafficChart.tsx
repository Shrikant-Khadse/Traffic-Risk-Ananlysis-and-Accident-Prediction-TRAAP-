import React, { useState } from 'react';
import { BarChart3, TrendingUp } from 'lucide-react';

export default function TrafficChart() {
  const [range, setRange] = useState<'today' | 'week' | 'month'>('today');
  const [selectedPeriod, setSelectedPeriod] = useState<string | null>(null);

  const chartDataByRange = {
    today: [
      { period: '6AM', accidents: 12, risk: 35 },
      { period: '8AM', accidents: 28, risk: 65 },
      { period: '10AM', accidents: 18, risk: 45 },
      { period: '12PM', accidents: 22, risk: 55 },
      { period: '2PM', accidents: 15, risk: 40 },
      { period: '4PM', accidents: 32, risk: 78 },
      { period: '6PM', accidents: 45, risk: 89 },
      { period: '8PM', accidents: 25, risk: 58 },
    ],
    week: [
      { period: 'Mon', accidents: 38, risk: 62 },
      { period: 'Tue', accidents: 29, risk: 48 },
      { period: 'Wed', accidents: 34, risk: 56 },
      { period: 'Thu', accidents: 42, risk: 71 },
      { period: 'Fri', accidents: 51, risk: 84 },
      { period: 'Sat', accidents: 31, risk: 49 },
      { period: 'Sun', accidents: 24, risk: 38 },
    ],
    month: [
      { period: 'Week 1', accidents: 184, risk: 54 },
      { period: 'Week 2', accidents: 212, risk: 63 },
      { period: 'Week 3', accidents: 176, risk: 47 },
      { period: 'Week 4', accidents: 238, risk: 72 },
    ],
  };
  const chartData = chartDataByRange[range];
  const maxAccidents = Math.max(...chartData.map((data) => data.accidents));
  const maxRisk = Math.max(...chartData.map((data) => data.risk));
  const selectedData = chartData.find((data) => data.period === selectedPeriod);
  const periodLabel = range === 'today' ? 'Hour' : range === 'week' ? 'Day' : 'Period';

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

      <div className="mb-4 flex items-center justify-between gap-3">
        <label htmlFor="traffic-chart-range" className="text-xs font-medium text-gray-500">
          View by
        </label>
        <select
          id="traffic-chart-range"
          value={range}
          onChange={(event) => {
            setRange(event.target.value as typeof range);
            setSelectedPeriod(null);
          }}
          className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-100"
        >
          <option value="today">Today</option>
          <option value="week">This week</option>
          <option value="month">This month</option>
        </select>
      </div>

      <div className="space-y-4">
        {chartData.map((data) => (
          <button
            type="button"
            key={data.period}
            onClick={() => setSelectedPeriod(data.period)}
            aria-pressed={selectedPeriod === data.period}
            aria-label={`${periodLabel} ${data.period}: ${data.accidents} accidents, ${data.risk}% risk`}
            className={`w-full rounded-lg px-2 py-1 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${
              selectedPeriod === data.period ? 'bg-purple-50' : 'hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 text-xs font-medium text-gray-600">
                {data.period}
              </div>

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
          </button>
        ))}
      </div>

      {selectedData && (
        <p aria-live="polite" className="mt-3 text-xs text-gray-600">
          {periodLabel} {selectedData.period}: <span className="font-semibold text-orange-600">{selectedData.accidents} incidents</span>
          {' · '}Risk level <span className="font-semibold text-gray-900">{selectedData.risk}%</span>
        </p>
      )}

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
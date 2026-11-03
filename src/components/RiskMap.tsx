import React, { useState } from 'react';
import { MapPin, Navigation, Zap } from 'lucide-react';

export default function RiskMap() {
  const [selectedZone, setSelectedZone] = useState<string | null>(null);
  const riskZones = [
    { name: 'Central Delhi', risk: 89, color: 'red', lat: 28.6139, lng: 77.2090 },
    { name: 'Mumbai Highway', risk: 72, color: 'orange', lat: 19.0760, lng: 72.8777 },
    { name: 'Bangalore Tech', risk: 45, color: 'yellow', lat: 12.9716, lng: 77.5946 },
    { name: 'Chennai Port', risk: 23, color: 'green', lat: 13.0827, lng: 80.2707 },
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Risk Zones Map</h3>
          <p className="text-sm text-gray-600">Live traffic risk monitoring</p>
        </div>
        <Navigation size={20} className="text-purple-600" />
      </div>

      {/* Simulated Map View */}
      <div className="relative bg-gradient-to-br from-blue-50 to-green-50 rounded-lg h-64 mb-4 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        
        {/* Risk Zone Markers */}
        {riskZones.map((zone, index) => (
          <button
            type="button"
            key={index}
            onClick={() => setSelectedZone(zone.name)}
            aria-label={`Select ${zone.name}, risk ${zone.risk}%`}
            aria-pressed={selectedZone === zone.name}
            className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2"
            style={{
              left: `${20 + (index * 20)}%`,
              top: `${30 + (index * 15)}%`,
            }}
          >
            <div className={`h-4 w-4 rounded-full transition-transform ${
              zone.color === 'red' ? 'bg-red-500' :
              zone.color === 'orange' ? 'bg-orange-500' :
              zone.color === 'yellow' ? 'bg-yellow-500' : 'bg-green-500'
            } border-2 border-white shadow-lg ${selectedZone === zone.name ? 'scale-150 ring-2 ring-gray-900 ring-offset-2' : 'animate-pulse'}`}>
            </div>
            
            {/* Tooltip */}
            <div className={`absolute bottom-6 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-lg bg-gray-900 px-3 py-2 text-xs text-white transition-opacity duration-200 ${
              selectedZone === zone.name ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
            }`}>
              <div className="font-medium">{zone.name}</div>
              <div>Risk: {zone.risk}%</div>
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
            </div>
          </button>
        ))}

        {/* Live indicator */}
        <div className="absolute top-4 right-4 flex items-center space-x-2 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-xs font-medium text-gray-700">LIVE</span>
        </div>
      </div>

      {/* Risk Zones List */}
      <div className="space-y-2">
        {riskZones.map((zone, index) => (
          <button
            type="button"
            key={index}
            onClick={() => setSelectedZone(zone.name)}
            aria-pressed={selectedZone === zone.name}
            className={`flex w-full items-center justify-between rounded-lg p-3 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${
              selectedZone === zone.name ? 'bg-purple-50' : 'hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center space-x-3">
              <MapPin size={16} className={
                zone.color === 'red' ? 'text-red-500' :
                zone.color === 'orange' ? 'text-orange-500' :
                zone.color === 'yellow' ? 'text-yellow-500' : 'text-green-500'
              } />
              <span className="text-sm font-medium text-gray-900">{zone.name}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className={`text-sm font-semibold ${
                zone.risk >= 70 ? 'text-red-600' :
                zone.risk >= 40 ? 'text-orange-600' : 'text-green-600'
              }`}>
                {zone.risk}%
              </span>
              {zone.risk >= 70 && <Zap size={14} className="text-red-500" />}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
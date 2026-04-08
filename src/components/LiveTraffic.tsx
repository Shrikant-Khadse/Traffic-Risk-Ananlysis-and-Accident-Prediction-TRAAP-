import React, { useState, useEffect } from 'react';
import { Radio, MapPin, Clock, AlertTriangle, Activity, Zap, Car } from 'lucide-react';

interface TrafficData {
  location: string;
  status: 'heavy' | 'moderate' | 'light';
  speed: number;
  vehicles: number;
  lastUpdate: string;
  incidents: number;
}

export default function LiveTraffic() {
  const [trafficData, setTrafficData] = useState<TrafficData[]>([
    { location: 'Delhi Ring Road', status: 'heavy', speed: 15, vehicles: 2847, lastUpdate: '2 min ago', incidents: 3 },
    { location: 'Mumbai Highway 1', status: 'moderate', speed: 45, vehicles: 1523, lastUpdate: '1 min ago', incidents: 1 },
    { location: 'Bangalore ORR', status: 'light', speed: 65, vehicles: 892, lastUpdate: '30 sec ago', incidents: 0 },
    { location: 'Chennai ECR', status: 'moderate', speed: 38, vehicles: 1247, lastUpdate: '1 min ago', incidents: 2 },
    { location: 'Hyderabad PVNR', status: 'heavy', speed: 22, vehicles: 1876, lastUpdate: '45 sec ago', incidents: 1 },
    { location: 'Pune Expressway', status: 'light', speed: 72, vehicles: 654, lastUpdate: '2 min ago', incidents: 0 },
  ]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTrafficData(prev => prev.map(item => ({
        ...item,
        speed: Math.max(10, item.speed + (Math.random() - 0.5) * 10),
        vehicles: Math.max(100, item.vehicles + Math.floor((Math.random() - 0.5) * 200)),
        lastUpdate: 'Just now'
      })));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'heavy': return 'text-red-600 bg-red-100';
      case 'moderate': return 'text-orange-600 bg-orange-100';
      case 'light': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getSpeedColor = (speed: number) => {
    if (speed < 25) return 'text-red-600';
    if (speed < 50) return 'text-orange-600';
    return 'text-green-600';
  };

  return (
    <div className="flex-1 p-6 overflow-y-auto">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-2">
          <Radio size={32} className="text-purple-600" />
          <h2 className="text-3xl font-bold text-gray-900">Live Traffic Monitor</h2>
          <div className="flex items-center space-x-2 bg-green-100 text-green-700 px-3 py-1 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">LIVE</span>
          </div>
        </div>
        <p className="text-gray-600">Real-time traffic monitoring across major routes</p>
      </div>

      {/* Live Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg p-4 shadow-md">
          <div className="flex items-center space-x-2 mb-2">
            <Activity size={20} className="text-blue-600" />
            <span className="text-sm font-medium text-gray-600">Active Routes</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{trafficData.length}</p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-md">
          <div className="flex items-center space-x-2 mb-2">
            <Car size={20} className="text-green-600" />
            <span className="text-sm font-medium text-gray-600">Total Vehicles</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {trafficData.reduce((sum, item) => sum + item.vehicles, 0).toLocaleString()}
          </p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-md">
          <div className="flex items-center space-x-2 mb-2">
            <AlertTriangle size={20} className="text-orange-600" />
            <span className="text-sm font-medium text-gray-600">Active Incidents</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {trafficData.reduce((sum, item) => sum + item.incidents, 0)}
          </p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-md">
          <div className="flex items-center space-x-2 mb-2">
            <Zap size={20} className="text-purple-600" />
            <span className="text-sm font-medium text-gray-600">Avg Speed</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {Math.round(trafficData.reduce((sum, item) => sum + item.speed, 0) / trafficData.length)} km/h
          </p>
        </div>
      </div>

      {/* Traffic Routes */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Live Traffic Routes</h3>
        
        <div className="space-y-4">
          {trafficData.map((route, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all duration-200">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <MapPin size={20} className="text-purple-600" />
                  <h4 className="font-semibold text-gray-900">{route.location}</h4>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(route.status)}`}>
                  {route.status.charAt(0).toUpperCase() + route.status.slice(1)}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Speed</p>
                  <p className={`text-lg font-bold ${getSpeedColor(route.speed)}`}>
                    {Math.round(route.speed)} km/h
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Vehicles</p>
                  <p className="text-lg font-bold text-gray-900">{route.vehicles.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Incidents</p>
                  <p className="text-lg font-bold text-gray-900">{route.incidents}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Updated</p>
                  <div className="flex items-center space-x-1">
                    <Clock size={12} className="text-gray-400" />
                    <p className="text-sm text-gray-600">{route.lastUpdate}</p>
                  </div>
                </div>
              </div>

              {/* Speed Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-500 ${
                    route.speed < 25 ? 'bg-red-500' :
                    route.speed < 50 ? 'bg-orange-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${Math.min((route.speed / 80) * 100, 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
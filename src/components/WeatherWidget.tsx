import React from 'react';
import { Cloud, Sun, CloudRain, Eye, Wind, Thermometer } from 'lucide-react';

export default function WeatherWidget() {
  const weatherData = [
    {
      city: 'Delhi',
      condition: 'Clear',
      temp: 28,
      humidity: 45,
      visibility: 10,
      windSpeed: 12,
      trafficImpact: 'Low',
      icon: Sun,
      bgColor: 'from-yellow-400 to-orange-500',
    },
    {
      city: 'Mumbai',
      condition: 'Heavy Rain',
      temp: 24,
      humidity: 85,
      visibility: 3,
      windSpeed: 25,
      trafficImpact: 'High',
      icon: CloudRain,
      bgColor: 'from-blue-500 to-blue-700',
    },
    {
      city: 'Bangalore',
      condition: 'Foggy',
      temp: 19,
      humidity: 78,
      visibility: 2,
      windSpeed: 8,
      trafficImpact: 'High',
      icon: Cloud,
      bgColor: 'from-gray-400 to-gray-600',
    },
    {
      city: 'Chennai',
      condition: 'Partly Cloudy',
      temp: 31,
      humidity: 65,
      visibility: 8,
      windSpeed: 15,
      trafficImpact: 'Medium',
      icon: Cloud,
      bgColor: 'from-blue-400 to-blue-600',
    },
  ];

  const getImpactColor = (impact: string) => {
    switch (impact.toLowerCase()) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-orange-600 bg-orange-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Weather Conditions</h3>
          <p className="text-sm text-gray-600">Real-time weather impact on traffic</p>
        </div>
        <div className="flex items-center space-x-2 text-blue-600">
          <Cloud size={20} />
          <span className="text-sm font-medium">Live Data</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {weatherData.map((weather, index) => (
          <div key={index} className="relative overflow-hidden rounded-lg group cursor-pointer">
            {/* Weather Card */}
            <div className={`bg-gradient-to-br ${weather.bgColor} p-4 text-white min-h-[200px] flex flex-col justify-between transform group-hover:scale-105 transition-all duration-300`}>
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold text-lg">{weather.city}</h4>
                  <weather.icon size={24} className="opacity-80" />
                </div>
                <p className="text-sm opacity-90 mb-2">{weather.condition}</p>
                <p className="text-2xl font-bold mb-4">{weather.temp}°C</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm opacity-90">
                  <div className="flex items-center space-x-1">
                    <Eye size={12} />
                    <span>Visibility</span>
                  </div>
                  <span>{weather.visibility}km</span>
                </div>
                <div className="flex items-center justify-between text-sm opacity-90">
                  <div className="flex items-center space-x-1">
                    <Wind size={12} />
                    <span>Wind</span>
                  </div>
                  <span>{weather.windSpeed}km/h</span>
                </div>
                <div className="flex items-center justify-between text-sm opacity-90">
                  <div className="flex items-center space-x-1">
                    <Thermometer size={12} />
                    <span>Humidity</span>
                  </div>
                  <span>{weather.humidity}%</span>
                </div>
              </div>
            </div>

            {/* Traffic Impact Badge */}
            <div className="absolute top-3 right-3">
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${getImpactColor(weather.trafficImpact)}`}>
                {weather.trafficImpact} Impact
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="mt-6 grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
        <div className="text-center">
          <p className="text-2xl font-bold text-green-600">2</p>
          <p className="text-xs text-gray-500">Cities Clear</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-orange-600">1</p>
          <p className="text-xs text-gray-500">Medium Risk</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-red-600">1</p>
          <p className="text-xs text-gray-500">High Risk</p>
        </div>
      </div>
    </div>
  );
}
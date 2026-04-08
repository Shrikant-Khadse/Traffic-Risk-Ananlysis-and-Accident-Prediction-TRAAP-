import React from 'react';
import { Cloud, Sun, CloudRain, Eye, Wind, Thermometer, Droplets, Gauge, AlertTriangle } from 'lucide-react';

export default function WeatherConditions() {
  const weatherData = [
    {
      city: 'Delhi',
      condition: 'Clear',
      temp: 28,
      humidity: 45,
      visibility: 10,
      windSpeed: 12,
      pressure: 1013,
      uvIndex: 7,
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
      pressure: 1008,
      uvIndex: 2,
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
      pressure: 1015,
      uvIndex: 1,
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
      pressure: 1011,
      uvIndex: 6,
      trafficImpact: 'Medium',
      icon: Cloud,
      bgColor: 'from-blue-400 to-blue-600',
    },
    {
      city: 'Hyderabad',
      condition: 'Clear',
      temp: 26,
      humidity: 52,
      visibility: 12,
      windSpeed: 10,
      pressure: 1014,
      uvIndex: 8,
      trafficImpact: 'Low',
      icon: Sun,
      bgColor: 'from-yellow-400 to-orange-500',
    },
    {
      city: 'Pune',
      condition: 'Light Rain',
      temp: 22,
      humidity: 72,
      visibility: 6,
      windSpeed: 18,
      pressure: 1009,
      uvIndex: 3,
      trafficImpact: 'Medium',
      icon: CloudRain,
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

  const highImpactCities = weatherData.filter(w => w.trafficImpact === 'High').length;
  const avgTemp = Math.round(weatherData.reduce((sum, w) => sum + w.temp, 0) / weatherData.length);
  const avgVisibility = Math.round(weatherData.reduce((sum, w) => sum + w.visibility, 0) / weatherData.length);

  return (
    <div className="flex-1 p-6 overflow-y-auto">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-2">
          <Cloud size={32} className="text-blue-600" />
          <h2 className="text-3xl font-bold text-gray-900">Weather Conditions</h2>
        </div>
        <p className="text-gray-600">Real-time weather monitoring and traffic impact analysis</p>
      </div>

      {/* Weather Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg p-6 shadow-md">
          <div className="flex items-center space-x-2 mb-2">
            <Thermometer size={20} className="text-red-500" />
            <span className="text-sm font-medium text-gray-600">Avg Temperature</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{avgTemp}°C</p>
        </div>
        <div className="bg-white rounded-lg p-6 shadow-md">
          <div className="flex items-center space-x-2 mb-2">
            <Eye size={20} className="text-blue-500" />
            <span className="text-sm font-medium text-gray-600">Avg Visibility</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{avgVisibility} km</p>
        </div>
        <div className="bg-white rounded-lg p-6 shadow-md">
          <div className="flex items-center space-x-2 mb-2">
            <AlertTriangle size={20} className="text-orange-500" />
            <span className="text-sm font-medium text-gray-600">High Impact</span>
          </div>
          <p className="text-3xl font-bold text-red-600">{highImpactCities}</p>
        </div>
        <div className="bg-white rounded-lg p-6 shadow-md">
          <div className="flex items-center space-x-2 mb-2">
            <Cloud size={20} className="text-gray-500" />
            <span className="text-sm font-medium text-gray-600">Cities Monitored</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{weatherData.length}</p>
        </div>
      </div>

      {/* Weather Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {weatherData.map((weather, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
            {/* Weather Header */}
            <div className={`bg-gradient-to-br ${weather.bgColor} p-6 text-white`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">{weather.city}</h3>
                <weather.icon size={32} className="opacity-90" />
              </div>
              <p className="text-lg opacity-90 mb-2">{weather.condition}</p>
              <p className="text-4xl font-bold">{weather.temp}°C</p>
            </div>

            {/* Weather Details */}
            <div className="p-6">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center space-x-2">
                  <Droplets size={16} className="text-blue-500" />
                  <div>
                    <p className="text-xs text-gray-500">Humidity</p>
                    <p className="font-semibold text-gray-900">{weather.humidity}%</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Eye size={16} className="text-green-500" />
                  <div>
                    <p className="text-xs text-gray-500">Visibility</p>
                    <p className="font-semibold text-gray-900">{weather.visibility} km</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Wind size={16} className="text-gray-500" />
                  <div>
                    <p className="text-xs text-gray-500">Wind Speed</p>
                    <p className="font-semibold text-gray-900">{weather.windSpeed} km/h</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Gauge size={16} className="text-purple-500" />
                  <div>
                    <p className="text-xs text-gray-500">Pressure</p>
                    <p className="font-semibold text-gray-900">{weather.pressure} hPa</p>
                  </div>
                </div>
              </div>

              {/* Traffic Impact */}
              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">Traffic Impact</span>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getImpactColor(weather.trafficImpact)}`}>
                    {weather.trafficImpact}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
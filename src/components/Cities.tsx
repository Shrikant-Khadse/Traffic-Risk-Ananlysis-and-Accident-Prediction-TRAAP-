import React, { useState } from 'react';
import { MapPin, Users, Car, AlertTriangle, TrendingUp, Search } from 'lucide-react';

interface CityData {
  name: string;
  population: string;
  vehicles: string;
  riskScore: number;
  accidents: number;
  trend: 'up' | 'down' | 'stable';
}

export default function Cities() {
  const [searchTerm, setSearchTerm] = useState('');
  
  const cities: CityData[] = [
    { name: 'Delhi', population: '32.9M', vehicles: '12.5M', riskScore: 87, accidents: 145, trend: 'up' },
    { name: 'Mumbai', population: '20.4M', vehicles: '8.2M', riskScore: 72, accidents: 98, trend: 'down' },
    { name: 'Bangalore', population: '13.2M', vehicles: '6.8M', riskScore: 45, accidents: 67, trend: 'stable' },
    { name: 'Chennai', population: '11.5M', vehicles: '5.1M', riskScore: 23, accidents: 34, trend: 'down' },
    { name: 'Kolkata', population: '14.8M', vehicles: '4.9M', riskScore: 56, accidents: 78, trend: 'up' },
    { name: 'Hyderabad', population: '10.2M', vehicles: '4.2M', riskScore: 38, accidents: 45, trend: 'stable' },
  ];

  const filteredCities = cities.filter(city =>
    city.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRiskColor = (score: number) => {
    if (score >= 70) return 'text-red-600 bg-red-100';
    if (score >= 40) return 'text-orange-600 bg-orange-100';
    return 'text-green-600 bg-green-100';
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp size={16} className="text-red-500" />;
      case 'down': return <TrendingUp size={16} className="text-green-500 rotate-180" />;
      default: return <div className="w-4 h-4 bg-gray-400 rounded-full"></div>;
    }
  };

  return (
    <div className="flex-1 p-6 overflow-y-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Cities Overview</h2>
        <p className="text-gray-600">Monitor traffic risk across major cities</p>
      </div>

      {/* Search */}
      <div className="mb-6 relative">
        <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search cities..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        />
      </div>

      {/* Cities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCities.map((city, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 group cursor-pointer">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <MapPin size={24} className="text-purple-600" />
                <h3 className="text-xl font-bold text-gray-900">{city.name}</h3>
              </div>
              {getTrendIcon(city.trend)}
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Users size={16} className="text-gray-500" />
                  <span className="text-sm text-gray-600">Population</span>
                </div>
                <span className="font-semibold text-gray-900">{city.population}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Car size={16} className="text-gray-500" />
                  <span className="text-sm text-gray-600">Vehicles</span>
                </div>
                <span className="font-semibold text-gray-900">{city.vehicles}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <AlertTriangle size={16} className="text-gray-500" />
                  <span className="text-sm text-gray-600">Accidents</span>
                </div>
                <span className="font-semibold text-gray-900">{city.accidents}</span>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Risk Score</span>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getRiskColor(city.riskScore)}`}>
                    {city.riskScore}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-500 ${
                      city.riskScore >= 70 ? 'bg-red-500' :
                      city.riskScore >= 40 ? 'bg-orange-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${city.riskScore}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
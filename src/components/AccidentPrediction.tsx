import React, { useState, useEffect } from 'react';
import { Brain, Target, Clock, MapPin, AlertTriangle, TrendingUp, Calendar } from 'lucide-react';
import axios from 'axios';

interface Prediction {
  id: number;
  city: string;
  riskScore: number;
  confidence: number;
  riskLevel: string;
  weatherCondition: string;
  features: {
    speed: number;
    density: number;
    weather: number;
    time: number;
  };
  timestamp: string;
}

export default function AccidentPrediction() {
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [lastUpdated, setLastUpdated] = useState<string>('');

  // ✅ Fetch predictions from backend
  const fetchPredictions = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/predict");
      const data = res.data.map((p: any, i: number) => ({
        id: i + 1,
        city: p.city,
        riskScore: p.riskScore,
        confidence: Math.round(p.confidence * 100),
        riskLevel: p.riskLevel,
        weatherCondition: p.weatherCondition,
        timestamp: p.timestamp,
        features: p.features
      }));
      setPredictions(data);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (err) {
      console.error("❌ Error fetching predictions:", err);
    }
  };

  useEffect(() => {
    fetchPredictions();
    const interval = setInterval(fetchPredictions, 15000); // every 15s
    return () => clearInterval(interval);
  }, []);

  const getProbabilityColor = (probability: number) => {
    if (probability >= 70) return 'text-red-600 bg-red-100';
    if (probability >= 40) return 'text-orange-600 bg-orange-100';
    return 'text-green-600 bg-green-100';
  };

  const getStatusColor = (riskLevel: string) => {
    if (riskLevel === 'High') return 'text-red-600 bg-red-100';
    if (riskLevel === 'Moderate') return 'text-orange-600 bg-orange-100';
    return 'text-green-600 bg-green-100';
  };

  const totalPredictions = predictions.length;
  const highRiskPredictions = predictions.filter(p => p.riskScore >= 70).length;
  const avgConfidence = predictions.length > 0
    ? Math.round(predictions.reduce((sum, p) => sum + p.confidence, 0) / predictions.length)
    : 0;

  return (
    <div className="flex-1 p-6 overflow-y-auto">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-2">
          <Brain size={32} className="text-purple-600" />
          <h2 className="text-3xl font-bold text-gray-900">Accident Prediction</h2>
        </div>
        <p className="text-gray-600">AI-powered accident prediction and prevention system</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg p-6 shadow-md">
          <div className="flex items-center space-x-2 mb-2">
            <Target size={20} className="text-blue-600" />
            <span className="text-sm font-medium text-gray-600">Total Predictions</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{totalPredictions}</p>
        </div>
        <div className="bg-white rounded-lg p-6 shadow-md">
          <div className="flex items-center space-x-2 mb-2">
            <AlertTriangle size={20} className="text-red-600" />
            <span className="text-sm font-medium text-gray-600">High Risk</span>
          </div>
          <p className="text-3xl font-bold text-red-600">{highRiskPredictions}</p>
        </div>
        <div className="bg-white rounded-lg p-6 shadow-md">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp size={20} className="text-green-600" />
            <span className="text-sm font-medium text-gray-600">Avg Confidence</span>
          </div>
          <p className="text-3xl font-bold text-green-600">{avgConfidence}%</p>
        </div>
        <div className="bg-white rounded-lg p-6 shadow-md">
          <div className="flex items-center space-x-2 mb-2">
            <Calendar size={20} className="text-purple-600" />
            <span className="text-sm font-medium text-gray-600">Last Updated</span>
          </div>
          <p className="text-lg font-bold text-gray-900">{lastUpdated || "Loading..."}</p>
        </div>
      </div>

      {/* Predictions List */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Active Predictions</h3>

        {predictions.length === 0 ? (
          <p className="text-gray-500">Loading real-time predictions...</p>
        ) : (
          <div className="space-y-4">
            {predictions.map((prediction) => (
              <div key={prediction.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-all duration-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <MapPin size={20} className="text-purple-600" />
                    <h4 className="font-semibold text-gray-900">{prediction.city}</h4>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(prediction.riskLevel)}`}>
                    {prediction.riskLevel}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Accident Probability</p>
                    <div className="flex items-center space-x-2">
                      <span className={`text-xl font-bold ${
                        prediction.riskScore >= 70 ? 'text-red-600' :
                        prediction.riskScore >= 40 ? 'text-orange-600' : 'text-green-600'
                      }`}>
                        {prediction.riskScore}%
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getProbabilityColor(prediction.riskScore)}`}>
                        {prediction.riskScore >= 70 ? 'High' :
                         prediction.riskScore >= 40 ? 'Medium' : 'Low'}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Weather</p>
                    <span className="font-semibold text-gray-900">{prediction.weatherCondition}</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Confidence</p>
                    <span className="text-xl font-bold text-blue-600">{prediction.confidence}%</span>
                  </div>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full transition-all duration-500 ${
                      prediction.riskScore >= 70 ? 'bg-red-500' :
                      prediction.riskScore >= 40 ? 'bg-orange-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${prediction.riskScore}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

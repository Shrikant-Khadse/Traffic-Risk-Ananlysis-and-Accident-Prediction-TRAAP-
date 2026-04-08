import React, { useState } from "react";
import {
  BarChart3,
  Download,
  Calendar,
  TrendingUp,
  FileText,
  Filter,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
  ResponsiveContainer,
} from "recharts";

// Define interfaces for better type safety
interface ReportData {
  totalAccidents: number;
  predictedAccidents: number;
  preventedAccidents: number;
  accuracy: number;
  avgRiskScore: number;
}

interface Period {
  value: string;
  label: string;
}

interface ChartDataItem {
  name: string;
  value: number;
}

interface TrendDataItem {
  day: string;
  risk: number;
}

type PeriodKey = 'week' | 'month' | 'year';

export default function Reports(): JSX.Element {
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodKey>("week");
  const [selectedCity, setSelectedCity] = useState<string>("all");

  const reportData: Record<PeriodKey, ReportData> = {
    week: {
      totalAccidents: 234,
      predictedAccidents: 189,
      preventedAccidents: 45,
      accuracy: 87,
      avgRiskScore: 42,
    },
    month: {
      totalAccidents: 1024,
      predictedAccidents: 856,
      preventedAccidents: 168,
      accuracy: 84,
      avgRiskScore: 45,
    },
    year: {
      totalAccidents: 12847,
      predictedAccidents: 10234,
      preventedAccidents: 2613,
      accuracy: 82,
      avgRiskScore: 48,
    },
  };

  const cities: string[] = ["all", "Delhi", "Mumbai", "Bangalore", "Chennai", "Hyderabad", "Pune"];
  const periods: Period[] = [
    { value: "week", label: "This Week" },
    { value: "month", label: "This Month" },
    { value: "year", label: "This Year" },
  ];

  const currentData: ReportData = reportData[selectedPeriod];

  // Chart data
  const chartData: ChartDataItem[] = [
    { name: "Accidents", value: currentData.totalAccidents },
    { name: "Predicted", value: currentData.predictedAccidents },
    { name: "Prevented", value: currentData.preventedAccidents },
  ];

  const trendData: TrendDataItem[] = [
    { day: "Mon", risk: 30 },
    { day: "Tue", risk: 45 },
    { day: "Wed", risk: 38 },
    { day: "Thu", risk: 50 },
    { day: "Fri", risk: 55 },
    { day: "Sat", risk: 60 },
    { day: "Sun", risk: 42 },
  ];

  const handlePeriodChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedPeriod(e.target.value as PeriodKey);
  };

  const handleCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCity(e.target.value);
  };

  return (
    <div className="flex-1 p-6 overflow-y-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-2">
          <BarChart3 size={32} className="text-purple-600" />
          <h2 className="text-3xl font-bold text-gray-900">Reports & Analytics</h2>
        </div>
        <p className="text-gray-600">
          Comprehensive traffic analysis and performance metrics
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Filter size={20} className="text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">Report Filters</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Time Period
            </label>
            <select
              value={selectedPeriod}
              onChange={handlePeriodChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              {periods.map((period) => (
                <option key={period.value} value={period.value}>
                  {period.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              City
            </label>
            <select
              value={selectedCity}
              onChange={handleCityChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city === "all" ? "All Cities" : city}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
        <div className="bg-white rounded-lg p-6 shadow-md">
          <div className="flex items-center space-x-2 mb-2">
            <AlertTriangle size={20} className="text-red-600" />
            <span className="text-sm font-medium text-gray-600">Total Accidents</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">
            {currentData.totalAccidents.toLocaleString()}
          </p>
        </div>
        <div className="bg-white rounded-lg p-6 shadow-md">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp size={20} className="text-blue-600" />
            <span className="text-sm font-medium text-gray-600">Predicted</span>
          </div>
          <p className="text-3xl font-bold text-blue-600">
            {currentData.predictedAccidents.toLocaleString()}
          </p>
        </div>
        <div className="bg-white rounded-lg p-6 shadow-md">
          <div className="flex items-center space-x-2 mb-2">
            <CheckCircle size={20} className="text-green-600" />
            <span className="text-sm font-medium text-gray-600">Prevented</span>
          </div>
          <p className="text-3xl font-bold text-green-600">
            {currentData.preventedAccidents.toLocaleString()}
          </p>
        </div>
        <div className="bg-white rounded-lg p-6 shadow-md">
          <div className="flex items-center space-x-2 mb-2">
            <BarChart3 size={20} className="text-purple-600" />
            <span className="text-sm font-medium text-gray-600">Accuracy</span>
          </div>
          <p className="text-3xl font-bold text-purple-600">{currentData.accuracy}%</p>
        </div>
        <div className="bg-white rounded-lg p-6 shadow-md">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp size={20} className="text-orange-600" />
            <span className="text-sm font-medium text-gray-600">Avg Risk</span>
          </div>
          <p className="text-3xl font-bold text-orange-600">
            {currentData.avgRiskScore}%
          </p>
        </div>
      </div>

      {/* Analytics Charts */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Analytics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Bar Chart */}
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#7c3aed" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          {/* Line Chart */}
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="risk" stroke="#10b981" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Export Options */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Export Reports</h3>
          <div className="flex space-x-3">
            <button 
              type="button"
              className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
            >
              <Download size={16} />
              <span>Export PDF</span>
            </button>
            <button 
              type="button"
              className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              <FileText size={16} />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all duration-200 cursor-pointer">
            <h4 className="font-semibold text-gray-900 mb-2">Traffic Analysis Report</h4>
            <p className="text-sm text-gray-600 mb-3">
              Comprehensive traffic patterns and risk analysis
            </p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">Last generated: 2 hours ago</span>
              <Download size={16} className="text-purple-600" />
            </div>
          </div>
          <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all duration-200 cursor-pointer">
            <h4 className="font-semibold text-gray-900 mb-2">Prediction Accuracy Report</h4>
            <p className="text-sm text-gray-600 mb-3">
              AI model performance and accuracy metrics
            </p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">Last generated: 1 day ago</span>
              <Download size={16} className="text-purple-600" />
            </div>
          </div>
          <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all duration-200 cursor-pointer">
            <h4 className="font-semibold text-gray-900 mb-2">Weather Impact Report</h4>
            <p className="text-sm text-gray-600 mb-3">
              Weather conditions effect on traffic safety
            </p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">Last generated: 6 hours ago</span>
              <Download size={16} className="text-purple-600" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
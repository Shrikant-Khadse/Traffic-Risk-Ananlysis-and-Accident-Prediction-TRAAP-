import React from "react";
import StatsCard from "./StatsCard";
import TrafficChart from "./TrafficChart";
import RiskMap from "./RiskMap";
import WeatherWidget from "./WeatherWidget";
import SendTestAlertButton from "./SendTestAlertButton";


// Define the type for each stat item
interface StatItem {
  label: string;
  value: number;
  percentage: number;
  color: "green" | "yellow" | "red" | "blue" | "orange" | "gray";
}

// Define the type for each card
interface StatsCardData {
  title: string;
  stats: StatItem[];
}

export default function Dashboard() {
  const statsData: StatsCardData[] = [
    {
      title: "Traffic Risk Overview",
      stats: [
        { label: "Low Risk", value: 847, percentage: 65, color: "green" },
        { label: "Medium Risk", value: 312, percentage: 24, color: "yellow" },
        { label: "High Risk", value: 143, percentage: 11, color: "red" },
      ],
    },
    {
      title: "Accident Prediction",
      stats: [
        { label: "Predicted", value: 23, percentage: 45, color: "blue" },
        { label: "Ongoing", value: 8, percentage: 15, color: "orange" },
        { label: "Resolved", value: 67, percentage: 85, color: "green" },
      ],
    },
    {
      title: "Weather Impact",
      stats: [
        { label: "Clear", value: 1247, percentage: 78, color: "green" },
        { label: "Rain", value: 234, percentage: 15, color: "blue" },
        { label: "Fog", value: 89, percentage: 5, color: "gray" },
        { label: "Severe", value: 32, percentage: 2, color: "red" },
      ],
    },
  ];

  return (
    <div className="flex-1 p-6 overflow-y-auto">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Traffic Dashboard</h2>
        <p className="text-gray-600">
          Real-time traffic risk analysis and accident prediction
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {statsData.map((card, index) => (
          <StatsCard key={index} title={card.title} stats={card.stats} />
        ))}
      </div>

      {/* Charts and Map Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        <TrafficChart />
        <RiskMap />
      </div>

      {/* Weather Widget */}
      <div className="grid grid-cols-1 gap-6">
        <WeatherWidget />
      </div>
    </div>
  );
}

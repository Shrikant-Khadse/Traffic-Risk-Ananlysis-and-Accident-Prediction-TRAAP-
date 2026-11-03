import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Car,
  CloudRain,
  CloudFog,
  AlertTriangle,
  Ambulance,
  Bell,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface AlertPanelProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

interface Alert {
  id: number;
  city: string;
  type: "accident" | "rain" | "fog" | "closure" | "emergency";
  severity: "low" | "medium" | "high";
  message: string;
  time: string;
}

const icons: Record<string, JSX.Element> = {
  accident: <Car className="text-red-500" size={20} />,
  rain: <CloudRain className="text-blue-500" size={20} />,
  fog: <CloudFog className="text-gray-500" size={20} />,
  closure: <AlertTriangle className="text-yellow-500" size={20} />,
  emergency: <Ambulance className="text-orange-500" size={20} />,
};

export default function AlertPanel({ isCollapsed, onToggle }: AlertPanelProps) {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [cityFilter, setCityFilter] = useState<string>("All");

  const sampleAlerts: Omit<Alert, "id" | "time">[] = [
    {
      city: "Mumbai",
      type: "accident",
      severity: "high",
      message: "Major accident on Western Express Highway.",
    },
    {
      city: "Delhi",
      type: "rain",
      severity: "medium",
      message: "Heavy rain causing low visibility.",
    },
    {
      city: "Pune",
      type: "fog",
      severity: "low",
      message: "Fog reported near Hinjewadi IT Park.",
    },
    {
      city: "Nagpur",
      type: "closure",
      severity: "medium",
      message: "Road closure near Sitabuldi Square.",
    },
    {
      city: "Bangalore",
      type: "emergency",
      severity: "high",
      message: "Ambulance stuck in traffic near MG Road.",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      const newAlert =
        sampleAlerts[Math.floor(Math.random() * sampleAlerts.length)];
      setAlerts((prev) => [
        {
          id: Date.now(),
          ...newAlert,
          time: new Date().toLocaleTimeString(),
        },
        ...prev,
      ].slice(0, 5)); // keep only 5 latest alerts
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const filteredAlerts =
    cityFilter === "All"
      ? alerts
      : alerts.filter((alert) => alert.city === cityFilter);

  if (isCollapsed) {
    return (
      <div className="flex items-center justify-between p-4 lg:min-h-screen lg:flex-col lg:justify-start">
        <button
          type="button"
          onClick={onToggle}
          aria-label="Expand Live Alerts"
          title="Expand Live Alerts"
          className="rounded-lg p-2 text-gray-700 transition-colors hover:bg-gray-200"
        >
          <ChevronRight size={20} />
        </button>
        <Bell className="text-gray-500" size={20} aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-md">
      {/* Header */}
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-bold text-gray-800">Live Alerts</h2>
        <div className="flex items-center gap-2">
          <select
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            aria-label="Filter alerts by city"
            className="rounded border border-gray-300 px-2 py-1 text-sm"
          >
            <option value="All">All Cities</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Delhi">Delhi</option>
            <option value="Pune">Pune</option>
            <option value="Nagpur">Nagpur</option>
            <option value="Bangalore">Bangalore</option>
          </select>
          <button
            type="button"
            onClick={onToggle}
            aria-label="Collapse Live Alerts"
            title="Collapse Live Alerts"
            className="rounded-lg p-2 text-gray-700 transition-colors hover:bg-gray-100"
          >
            <ChevronLeft size={20} />
          </button>
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-2 max-h-80 overflow-hidden">
        <AnimatePresence>
          {filteredAlerts.map((alert) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, y: -50 }}   // comes from top
              animate={{ opacity: 1, y: 0 }}     // settles in place
              exit={{ opacity: 0, y: 50 }}       // fades out bottom
              transition={{ duration: 0.7 }}
              className={`flex items-center p-3 rounded-lg shadow-sm border-l-4
                ${
                  alert.severity === "high"
                    ? "bg-red-50 border-red-500"
                    : alert.severity === "medium"
                    ? "bg-yellow-50 border-yellow-500"
                    : "bg-green-50 border-green-500"
                }`}
            >
              {/* Icon */}
              <div className="mr-3">{icons[alert.type]}</div>
              {/* Message */}
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">
                  {alert.message}
                </p>
                <p className="text-xs text-gray-500">
                  {alert.city} • {alert.time}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

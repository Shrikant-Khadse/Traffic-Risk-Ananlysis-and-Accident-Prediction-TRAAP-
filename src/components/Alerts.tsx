import React, { useState, useEffect } from "react";
import {
  AlertTriangle,
  MessageCircle,
  CheckCircle,
  X,
  Send,
  Bell,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Alert {
  id: number;
  type: "critical" | "warning" | "info";
  title: string;
  description: string;
  location: string;
  city: string;
  timestamp: string;
  whatsappSent: boolean;
  resolved: boolean;
  priority: "high" | "medium" | "low";
}

// sample templates for new alerts
const sampleAlerts: Omit<Alert, "id" | "timestamp" | "whatsappSent" | "resolved">[] = [
  {
    type: "critical",
    title: "Severe Accident Risk Detected",
    description:
      "Multiple risk factors detected: heavy rain, rush hour traffic, and poor visibility.",
    location: "Ring Road Junction",
    city: "Delhi",
    priority: "high",
  },
  {
    type: "warning",
    title: "Traffic Congestion Alert",
    description: "Unusual traffic buildup detected. Estimated delay: 25 minutes.",
    location: "Bandra Worli Sea Link",
    city: "Mumbai",
    priority: "medium",
  },
  {
    type: "info",
    title: "Weather Advisory",
    description: "Heavy fog expected to reduce visibility. Drive with caution.",
    location: "Electronic City",
    city: "Bangalore",
    priority: "low",
  },
  {
    type: "critical",
    title: "Emergency Vehicle Stuck",
    description: "Ambulance stuck in heavy traffic – requires clearance.",
    location: "MG Road",
    city: "Bangalore",
    priority: "high",
  },
  {
    type: "warning",
    title: "Road Closure",
    description: "Road closed for maintenance. Please use alternative route.",
    location: "Sitabuldi Square",
    city: "Nagpur",
    priority: "medium",
  },
  {
    type: "warning",
    title: "Traffic Congestion Alert",
    description: "Slow-moving traffic reported near the city center.",
    location: "Anna Salai",
    city: "Chennai",
    priority: "medium",
  },
  {
    type: "info",
    title: "Busy Junction Advisory",
    description: "Traffic volume is elevated. Allow extra travel time.",
    location: "A. J. C. Bose Road",
    city: "Kolkata",
    priority: "low",
  },
  {
    type: "warning",
    title: "Congestion Risk Detected",
    description: "Heavy traffic reported during the evening commute.",
    location: "HITEC City Road",
    city: "Hyderabad",
    priority: "medium",
  },
];

interface AlertsProps {
  initialCity?: string;
}

const alertFilters = ["all", "active", "resolved"] as const;

export default function Alerts({ initialCity }: AlertsProps) {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [filter, setFilter] = useState<(typeof alertFilters)[number]>("all");
  const [cityFilter, setCityFilter] = useState<string>(initialCity ?? "All");

  // inject random alerts every 8s
  useEffect(() => {
    const interval = setInterval(() => {
      const newAlert =
        sampleAlerts[Math.floor(Math.random() * sampleAlerts.length)];
      setAlerts((prev) => [
        {
          id: Date.now(),
          ...newAlert,
          timestamp: new Date().toLocaleString(),
          whatsappSent: false,
          resolved: false,
        },
        ...prev,
      ]);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  // action handlers
  const markAsResolved = (id: number) =>
    setAlerts((alerts) =>
      alerts.map((a) => (a.id === id ? { ...a, resolved: true } : a))
    );

  const sendWhatsAppAlert = (id: number) =>
    setAlerts((alerts) =>
      alerts.map((a) => (a.id === id ? { ...a, whatsappSent: true } : a))
    );

  // filtering logic
  const filteredAlerts = alerts
    .filter((alert) => {
      if (filter === "active") return !alert.resolved;
      if (filter === "resolved") return alert.resolved;
      return true;
    })
    .filter((alert) =>
      cityFilter === "All" ? true : alert.city === cityFilter
    )
    .sort((a, b) => {
      const priorityOrder = { high: 1, medium: 2, low: 3 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    });

  // counters
  const activeAlerts = alerts.filter((a) => !a.resolved).length;
  const criticalAlerts = alerts.filter(
    (a) => a.type === "critical" && !a.resolved
  ).length;
  const whatsappSent = alerts.filter((a) => a.whatsappSent).length;
  const resolvedToday = alerts.filter((a) => a.resolved).length;

  return (
    <div className="flex-1 p-6 overflow-y-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-2">
          <AlertTriangle size={32} className="text-red-600" />
          <h2 className="text-3xl font-bold text-gray-900">
            Alert Management
          </h2>
        </div>
        <p className="text-gray-600">
          Monitor and manage traffic alerts and notifications
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <SummaryCard label="Active Alerts" value={activeAlerts} icon={<Bell className="text-blue-600" />} />
        <SummaryCard label="Critical" value={criticalAlerts} icon={<AlertTriangle className="text-red-600" />} />
        <SummaryCard label="WhatsApp Sent" value={whatsappSent} icon={<MessageCircle className="text-green-600" />} />
        <SummaryCard label="Resolved Today" value={resolvedToday} icon={<CheckCircle className="text-purple-600" />} />
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between mb-6">
        <div className="space-x-4">
          {alertFilters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === f
                  ? "bg-purple-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <select
          value={cityFilter}
          onChange={(e) => setCityFilter(e.target.value)}
          className="border border-gray-300 rounded px-2 py-1 text-sm"
        >
          <option value="All">All Cities</option>
          <option value="Delhi">Delhi</option>
          <option value="Mumbai">Mumbai</option>
          <option value="Bangalore">Bangalore</option>
          <option value="Chennai">Chennai</option>
          <option value="Kolkata">Kolkata</option>
          <option value="Hyderabad">Hyderabad</option>
          <option value="Nagpur">Nagpur</option>
        </select>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        <AnimatePresence>
          {filteredAlerts.map((alert) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4 }}
              className={`p-6 border-l-4 rounded-lg shadow-md ${
                alert.priority === "high"
                  ? "bg-red-50 border-red-500"
                  : alert.priority === "medium"
                  ? "bg-yellow-50 border-yellow-500"
                  : "bg-green-50 border-green-500"
              } ${alert.resolved ? "opacity-60" : ""}`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-semibold text-gray-900">{alert.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">{alert.description}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {alert.city} – {alert.location}
                  </p>
                  <p className="text-xs text-gray-500">
                    {alert.timestamp}
                  </p>
                </div>
                {!alert.resolved && (
                  <button
                    onClick={() => markAsResolved(alert.id)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center space-x-2">
                  <MessageCircle
                    size={16}
                    className={
                      alert.whatsappSent ? "text-green-500" : "text-gray-400"
                    }
                  />
                  <span
                    className={`text-sm ${
                      alert.whatsappSent ? "text-green-600" : "text-gray-500"
                    }`}
                  >
                    {alert.whatsappSent ? "WhatsApp Sent ✓" : "WhatsApp Pending"}
                  </span>
                </div>
                {!alert.whatsappSent && !alert.resolved && (
                  <button
                    onClick={() => sendWhatsAppAlert(alert.id)}
                    className="flex items-center space-x-2 bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700 text-sm"
                  >
                    <Send size={14} />
                    <span>Send Alert</span>
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

// small card component
function SummaryCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: number;
  icon: JSX.Element;
}) {
  return (
    <div className="bg-white rounded-lg p-6 shadow-md">
      <div className="flex items-center space-x-2 mb-2">
        {icon}
        <span className="text-sm font-medium text-gray-600">{label}</span>
      </div>
      <p className="text-3xl font-bold text-gray-900">{value}</p>
    </div>
  );
}

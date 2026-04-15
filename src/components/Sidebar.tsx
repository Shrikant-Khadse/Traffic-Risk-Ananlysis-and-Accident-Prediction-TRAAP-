// Sidebar.jsx
import { useState } from "react";
import { ActiveView } from "../App";
import {
  LayoutDashboard,
  MapPin,
  Radio,
  Brain,
  Cloud,
  AlertTriangle,
  BarChart3,
  BookOpen,
  Settings,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
} from "lucide-react";

interface SidebarProps {
  activeView: ActiveView;
  onViewChange: (view: ActiveView) => void;
}

const menuItems: { icon: any; label: string; view: ActiveView }[] = [
  { icon: LayoutDashboard, label: "Dashboard", view: "dashboard" },
  { icon: MapPin, label: "Cities", view: "cities" },
  { icon: Radio, label: "Live Traffic", view: "live-traffic" },
  { icon: Brain, label: "Accident Prediction", view: "accident-prediction" },
  { icon: Cloud, label: "Weather Conditions", view: "weather" },
  { icon: AlertTriangle, label: "Alerts", view: "alerts" },
  { icon: BarChart3, label: "Reports & Analytics", view: "reports" },
  { icon: BookOpen, label: "Knowledge Base", view: "knowledge-base" },
  { icon: Settings, label: "Settings", view: "settings" },
];

export default function Sidebar({ activeView, onViewChange }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  // 🔹 WhatsApp Alert Handler
  const handleSendWhatsAppAlert = async () => {
    try {
      const response = await fetch("http://localhost:5000/send-alert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          location: "Nagpur",
          severity: "High",
          weather: "Stormy",
          trafficDensity: 120,
        }),
      });

      const data = await response.json();
      if (data.success) {
        alert("✅ WhatsApp alert sent successfully!");
      } else {
        alert("❌ Failed to send alert: " + data.error);
      }
    } catch (err) {
      console.error("Error:", err);
      alert("⚠️ Error sending WhatsApp alert.");
    }
  };

  return (
    <div
      className={`${
        isCollapsed ? "w-20 sm:w-20" : "w-full sm:w-64"
      } bg-gradient-to-b from-purple-700 to-purple-900 text-white transition-all duration-300 ease-in-out flex flex-col sm:min-h-screen`}
    >
      {/* Header */}
      <div className="p-6 border-b border-purple-600/30">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div>
              <h1 className="text-xl font-bold">TRAAP</h1>
              <p className="text-purple-200 text-sm">Traffic Risk Analysis</p>
            </div>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 rounded-lg hover:bg-purple-600/50 transition-colors"
          >
            {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item, index) => (
            <li key={index}>
              <button
                onClick={() => onViewChange(item.view)}
                className={`flex items-center p-3 rounded-lg transition-all duration-200 group ${
                  activeView === item.view
                    ? "bg-white/10 text-white shadow-lg"
                    : "text-purple-200 hover:bg-white/5 hover:text-white"
                } w-full text-left`}
              >
                <item.icon
                  size={20}
                  className={`${
                    isCollapsed ? "mx-auto" : "mr-3"
                  } transition-transform group-hover:scale-110`}
                />
                {!isCollapsed && (
                  <span className="font-medium">{item.label}</span>
                )}
              </button>
            </li>
          ))}

          {/* 🔹 Special WhatsApp Alert Button */}
          <li>
            <button
              onClick={handleSendWhatsAppAlert}
              className="flex items-center p-3 rounded-lg transition-all duration-200 group text-purple-200 hover:bg-green-600 hover:text-white w-full text-left"
            >
              <MessageCircle
                size={20}
                className={`${isCollapsed ? "mx-auto" : "mr-3"}`}
              />
              {!isCollapsed && (
                <span className="font-medium">Send WhatsApp Alert</span>
              )}
            </button>
          </li>
        </ul>
      </nav>

      {/* Footer */}
      {!isCollapsed && (
        <div className="p-4 border-t border-purple-600/30">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
              <span className="text-sm font-semibold">TR</span>
            </div>
            <div className="text-sm">
              <p className="font-medium">Traffic Admin</p>
              <p className="text-purple-300">System Monitor</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

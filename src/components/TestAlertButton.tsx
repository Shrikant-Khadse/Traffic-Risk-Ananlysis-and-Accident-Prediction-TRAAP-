import React, { useState } from "react";

const TestAlertButton: React.FC = () => {
  const [loading, setLoading] = useState(false);

  const sendTestAlert = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/send-alert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          location: "Nagpur",
          riskScore: 85,
          severity: "High",
          weather: "Rainy",
          trafficDensity: 120,
        }),
      });

      const data = await res.json();
      if (data.success) {
        alert("✅ WhatsApp alert sent!");
      } else {
        alert("❌ Failed: " + (data.error || "Unknown error"));
      }
    } catch (e) {
      console.error(e);
      alert("❌ Network error sending alert");
    }
    setLoading(false);
  };

  return (
    <div className="p-4 flex justify-center">
      <button
        onClick={sendTestAlert}
        disabled={loading}
        className={`px-6 py-3 rounded-xl shadow-md text-white transition transform ${
          loading
            ? "bg-gray-500 cursor-not-allowed"
            : "bg-green-600 hover:bg-green-700 hover:scale-105"
        }`}
      >
        {loading ? "⏳ Sending..." : "📲 Send Test Alert"}
      </button>
    </div>
  );
};

export default TestAlertButton;

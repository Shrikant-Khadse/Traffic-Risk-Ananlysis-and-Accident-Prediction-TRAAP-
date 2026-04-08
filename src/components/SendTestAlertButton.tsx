import React from "react";

const SendTestAlertButton: React.FC = () => {
  const handleSendAlert = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/send-alert", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: "🚨 This is a test alert from TRAAP dashboard!",
        }),
      });

      if (response.ok) {
        alert("✅ Test alert sent successfully!");
      } else {
        alert("❌ Failed to send test alert.");
      }
    } catch (error) {
      console.error("Error sending test alert:", error);
      alert("⚠️ Error while sending test alert.");
    }
  };

  return (
    <button
      onClick={handleSendAlert}
      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md transition-transform transform hover:scale-105"
    >
      Send Test Alert
    </button>
  );
};

export default SendTestAlertButton;

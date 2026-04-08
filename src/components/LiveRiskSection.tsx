import React from "react";
import TestAlertButton from "./TestAlertButton";

const LiveRiskSection: React.FC = () => {
  return (
    <section id="liverisk" className="p-6">
      <h2 className="text-xl font-bold mb-4">Live Risk Monitoring</h2>

      {/* Your existing live risk dashboard content */}

      {/* WhatsApp Test Alert Button */}
      <TestAlertButton />
    </section>
  );
};

export default LiveRiskSection;

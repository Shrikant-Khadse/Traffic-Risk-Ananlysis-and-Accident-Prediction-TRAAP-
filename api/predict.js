const demoPredictions = [
  {
    city: "Mumbai",
    riskScore: 82,
    confidence: 0.82,
    riskLevel: "High",
    weatherCondition: "Heavy Rain",
    features: { speed: 24, density: 0.71, weather: 4, time: 18 },
  },
  {
    city: "Pune",
    riskScore: 44,
    confidence: 0.44,
    riskLevel: "Low",
    weatherCondition: "Cloudy",
    features: { speed: 38, density: 0.44, weather: 1, time: 18 },
  },
  {
    city: "Nagpur",
    riskScore: 31,
    confidence: 0.31,
    riskLevel: "Low",
    weatherCondition: "Sunny",
    features: { speed: 45, density: 0.305, weather: 0, time: 18 },
  },
];

export default function handler(request, response) {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return response.status(405).json({ error: "Method not allowed" });
  }

  const timestamp = new Date().toISOString();
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("X-TRAAP-Data-Source", "demo");
  return response.status(200).json(
    demoPredictions.map((prediction) => ({ ...prediction, timestamp })),
  );
}

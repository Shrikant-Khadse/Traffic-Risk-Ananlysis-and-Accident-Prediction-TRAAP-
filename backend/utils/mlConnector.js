import axios from "axios";

export async function getPrediction(data) {
  try {
    const res = await axios.post("http://localhost:5001/predict", data);
    return res.data;
  } catch (err) {
    console.error("ML API Error:", err.message);
    return { risk_level: 0, confidence: 0 };
  }
}

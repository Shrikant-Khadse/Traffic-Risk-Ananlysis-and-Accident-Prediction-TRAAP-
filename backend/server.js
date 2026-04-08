// server.js
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { WebSocketServer } from "ws";
import dotenv from "dotenv";
import twilio from "twilio";
import axios from "axios"; // ✅ For ML + API calls
import { promises as fs } from "fs"; // ✅ For CSV logging
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Setup for CSV logging directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, "data");
const CSV_PATH = path.join(DATA_DIR, "predictions_log.csv");

// ✅ Ensure CSV folder and file exist
async function ensureDataDirAndFile() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    try {
      await fs.access(CSV_PATH);
    } catch {
      const header =
        "timestamp,city,speed,density,weather,time,riskScore,confidence,riskLevel,weatherCondition\n";
      await fs.writeFile(CSV_PATH, header, "utf8");
    }
  } catch (err) {
    console.error("❌ Error creating data directory or CSV file:", err);
  }
}

// ✅ Append predictions to CSV
async function appendPredictionsToCSV(predictions) {
  try {
    const rows =
      predictions
        .map((p) => {
          const city = String(p.city).replace(/,/g, "");
          const weatherCond = String(p.weatherCondition || "").replace(/,/g, "");
          const t = p.timestamp || new Date().toISOString();

          return [
            t,
            city,
            p.features?.speed ?? "",
            p.features?.density ?? "",
            p.features?.weather ?? "",
            p.features?.time ?? "",
            p.riskScore ?? "",
            p.confidence ?? "",
            p.riskLevel ?? "",
            weatherCond,
          ].join(",");
        })
        .join("\n") + "\n";

    await fs.appendFile(CSV_PATH, rows, "utf8");
  } catch (err) {
    console.error("❌ Error appending predictions to CSV:", err);
  }
}

// ✅ CORS — allow frontend (Vite/React)
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:5173",
      "http://localhost:5174",
    ],
    credentials: false,
  })
);
app.use(bodyParser.json());

// ✅ Twilio WhatsApp setup
const accountSid = process.env.TWILIO_SID || process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;

if (!accountSid || !authToken) {
  console.warn("⚠️ Missing Twilio SID/AUTH in .env");
}
const client = twilio(accountSid, authToken);

// ✅ Normalize WhatsApp numbers
const withWaPrefix = (val) =>
  val?.startsWith("whatsapp:") ? val : val ? `whatsapp:${val}` : val;

const FROM_WA = withWaPrefix(process.env.TWILIO_WHATSAPP_NUMBER);
const TO_WA = withWaPrefix(process.env.MY_WHATSAPP_NUMBER);

// ✅ Build WhatsApp alert message
function buildAlertMessage({
  location = "Mumbai",
  riskScore = Math.floor(Math.random() * 100),
  severity = "High",
  weather = "Heavy Rain",
  trafficDensity = Math.floor(Math.random() * 200),
  time = new Date().toLocaleString(),
} = {}) {
  return `🚨 TRAAP Alert 🚨

📍 Location: ${location}
⚠️ Risk Score: ${riskScore}/100
🔥 Severity: ${severity}
🌦️ Weather: ${weather}
🚗 Traffic Density: ${trafficDensity} vehicles/km
🕒 Time: ${time}

Stay alert and drive safely!`;
}

// ✅ WhatsApp alert handler
async function sendAlertHandler(req, res) {
  try {
    const { message, location, riskScore, severity, weather, trafficDensity, to } =
      req.body || {};

    const finalTo = withWaPrefix(to || TO_WA);
    if (!FROM_WA || !finalTo) {
      return res.status(400).json({
        success: false,
        error: "Missing WhatsApp numbers. Please check your .env",
      });
    }

    const alertMessage =
      message ||
      buildAlertMessage({ location, riskScore, severity, weather, trafficDensity });

    const result = await client.messages.create({
      body: alertMessage,
      from: FROM_WA,
      to: finalTo,
    });

    console.log("✅ WhatsApp Alert Sent:", result.sid);
    res.json({ success: true, sid: result.sid });
  } catch (err) {
    console.error("❌ Error sending WhatsApp:", err);
    res.status(500).json({ success: false, error: err.message });
  }
}

// ✅ API endpoints
app.post("/send-alert", sendAlertHandler);
app.post("/api/test-alert", sendAlertHandler);

// ✅ Mock REST APIs
app.get("/api/mock/traffic", (_req, res) => {
  res.json([
    {
      city: "Mumbai",
      density: 142,
      speedAvg: 24,
      incidents: 3,
      timestamp: new Date().toISOString(),
    },
    {
      city: "Pune",
      density: 88,
      speedAvg: 38,
      incidents: 1,
      timestamp: new Date().toISOString(),
    },
    {
      city: "Nagpur",
      density: 61,
      speedAvg: 45,
      incidents: 0,
      timestamp: new Date().toISOString(),
    },
  ]);
});

app.get("/api/mock/weather", (_req, res) => {
  res.json([
    {
      city: "Mumbai",
      condition: "Heavy Rain",
      tempC: 27,
      humidity: 86,
      windKph: 19,
      timestamp: new Date().toISOString(),
    },
    {
      city: "Pune",
      condition: "Cloudy",
      tempC: 24,
      humidity: 68,
      windKph: 11,
      timestamp: new Date().toISOString(),
    },
    {
      city: "Nagpur",
      condition: "Sunny",
      tempC: 31,
      humidity: 44,
      windKph: 9,
      timestamp: new Date().toISOString(),
    },
  ]);
});

// ✅ AI Prediction Route (Live ML + CSV Logging)
app.get("/api/predict", async (_req, res) => {
  try {
    // Fetch traffic + weather
    const [trafficRes, weatherRes] = await Promise.all([
      axios.get(`http://localhost:${PORT}/api/mock/traffic`),
      axios.get(`http://localhost:${PORT}/api/mock/weather`),
    ]);

    const trafficData = trafficRes.data;
    const weatherData = weatherRes.data;

    // Merge data
    const mergedData = trafficData.map((traffic) => {
      const weather = weatherData.find((w) => w.city === traffic.city);
      return {
        city: traffic.city,
        speed: traffic.speedAvg,
        density: traffic.density / 200,
        weather: weather
          ? ["Sunny", "Cloudy", "Rainy", "Stormy", "Heavy Rain"].indexOf(
              weather.condition
            )
          : 0,
        condition: weather ? weather.condition : "Unknown",
        time: new Date().getHours(),
      };
    });

    // Call ML model (Flask)
    const predictions = await Promise.all(
      mergedData.map(async (entry) => {
        const mlResponse = await axios.post("http://localhost:5001/predict", {
          speed: entry.speed,
          density: entry.density,
          weather: entry.weather,
          time: entry.time,
        });

        const { risk_level, confidence } = mlResponse.data;
        const riskLabel =
          risk_level === 1
            ? confidence > 0.6
              ? "High"
              : "Moderate"
            : "Low";

        return {
          city: entry.city,
          riskScore: Math.floor(confidence * 100),
          confidence,
          riskLevel: riskLabel,
          weatherCondition: entry.condition,
          features: {
            speed: entry.speed,
            density: entry.density,
            weather: entry.weather,
            time: entry.time,
          },
          timestamp: new Date().toISOString(),
        };
      })
    );

    console.log("✅ Real-Time ML Predictions:", predictions);

    await ensureDataDirAndFile();
    await appendPredictionsToCSV(predictions);

    res.json(predictions);
  } catch (error) {
    console.error("❌ Error generating ML predictions:", error.message);
    res.status(500).json({ error: "Prediction failed" });
  }
});

// ✅ Health check
app.get("/health", (_req, res) => res.json({ ok: true }));

// ✅ WebSocket for live dummy data (unchanged)
const WS_PORT = process.env.WS_PORT || 8080;
const wss = new WebSocketServer({ port: WS_PORT });
wss.on("connection", (ws) => {
  console.log("🌐 Client connected to WebSocket");
  const timer = setInterval(() => {
    const dummyData = {
      city: ["Mumbai", "Pune", "Nagpur"][Math.floor(Math.random() * 3)],
      riskScore: Math.floor(Math.random() * 100),
      trafficDensity: Math.floor(Math.random() * 200),
      weather: ["Sunny", "Cloudy", "Rainy", "Stormy"][Math.floor(Math.random() * 4)],
      timestamp: new Date().toISOString(),
    };
    try {
      ws.send(JSON.stringify(dummyData));
    } catch {}
  }, 5000);
  ws.on("close", () => clearInterval(timer));
});

// ✅ Start server
app.listen(PORT, async () => {
  await ensureDataDirAndFile();
  console.log(`🚀 HTTP API: http://localhost:${PORT}`);
  console.log(`🔌 WebSocket: ws://localhost:${WS_PORT}`);
  console.log(`🤖 ML API expected at: http://localhost:5001/predict`);
});

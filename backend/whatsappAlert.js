// whatsappAlert.js
import twilio from "twilio";

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);

async function sendWhatsAppAlert(data) {
  const messageBody = `🚨 TRAAP Alert 🚨

📍 Location: ${data.location}
⚠️ Risk Score: ${data.riskScore}/100
🔥 Severity: ${data.severity}
🌦️ Weather: ${data.weather}
🚗 Traffic Density: ${data.trafficDensity} vehicles/km
🕒 Time: ${new Date().toLocaleString()}`;

  try {
    const msg = await client.messages.create({
      body: messageBody,
      from: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER}`,
      to: `whatsapp:${process.env.MY_WHATSAPP_NUMBER}`,
    });

    console.log(`✅ Message sent with SID: ${msg.sid}`);
  } catch (error) {
    console.error("❌ Failed to send WhatsApp message:", error);
  }
}

export default sendWhatsAppAlert;
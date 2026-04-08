// testAlert.js
import sendWhatsAppAlert from "./whatsappAlert.js";

(async () => {
  try {
    await sendWhatsAppAlert(
      "whatsapp:+919356934502", // replace with your WhatsApp number
      "🚨 Test Alert: This is a test WhatsApp notification!"
    );
    console.log("✅ Test alert sent successfully!");
  } catch (error) {
    console.error("❌ Error sending test alert:", error);
  }
})();

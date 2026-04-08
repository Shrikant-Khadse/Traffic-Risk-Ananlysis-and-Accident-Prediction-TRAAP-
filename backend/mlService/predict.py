# ==========================================
# 📘 TRAAP ML Service - Real Prediction API
# ==========================================
import pandas as pd
import joblib
import numpy as np
import os
from datetime import datetime
import csv

# ✅ Step 1 — Load the trained model
model_path = os.path.join(os.path.dirname(__file__), "model.pkl")

try:
    model = joblib.load(model_path)
    print(f"✅ Loaded trained model from: {model_path}")
except Exception as e:
    print("❌ Failed to load model, please train first with train_model.py")
    raise e


# ✅ Step 2 — Predict accident risk
def predict_accident(features):
    """
    features = {
        "speed": float,
        "density": float,
        "weather": int,
        "time": int
    }
    """
    try:
        df = pd.DataFrame([features])

        # Model prediction
        prediction = model.predict(df)[0]
        proba = model.predict_proba(df)[0][1]

        result = {
            "risk_level": int(prediction),
            "confidence": round(float(proba), 3)
        }

        # ✅ Step 3 — Log to CSV (optional for paper data collection)
        log_path = os.path.join(os.path.dirname(__file__), "predictions_log.csv")
        file_exists = os.path.exists(log_path)
        with open(log_path, mode="a", newline="") as f:
            writer = csv.writer(f)
            if not file_exists:
                writer.writerow(["timestamp", "speed", "density", "weather", "time", "risk_level", "confidence"])
            writer.writerow([
                datetime.now().isoformat(),
                features.get("speed"),
                features.get("density"),
                features.get("weather"),
                features.get("time"),
                result["risk_level"],
                result["confidence"]
            ])

        return result

    except Exception as e:
        print("❌ Prediction error:", str(e))
        return {"error": str(e)}


# ✅ Step 4 — Optional: Quick local test
if __name__ == "__main__":
    sample = {
        "speed": 55,
        "density": 0.6,
        "weather": 3,  # 0=Sunny, 1=Cloudy, 2=Rainy, 3=Stormy, 4=Heavy Rain
        "time": 18
    }
    print("🧠 Testing model on sample:", sample)
    print("Prediction →", predict_accident(sample))

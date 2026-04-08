from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np

app = Flask(__name__)
CORS(app)

# ✅ Load your trained model
model = joblib.load("model.pkl")

@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()
        features = np.array([[data["speed"], data["density"], data["weather"], data["time"]]])
        prediction = model.predict(features)[0]
        proba = model.predict_proba(features)[0][1]

        return jsonify({
            "risk_level": int(prediction),
            "confidence": float(proba)
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5001)

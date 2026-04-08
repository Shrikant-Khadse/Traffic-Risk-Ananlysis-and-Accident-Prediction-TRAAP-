from flask import Flask, request, jsonify
from predict import predict_accident

app = Flask(__name__)

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        result = predict_accident(data)
        return jsonify(result)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/', methods=['GET'])
def home():
    return jsonify({"status": "ML API running", "endpoint": "/predict"})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001)

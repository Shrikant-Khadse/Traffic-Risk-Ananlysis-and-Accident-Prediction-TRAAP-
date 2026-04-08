import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix, roc_auc_score
import joblib
import os
from xgboost import XGBClassifier

# ✅ Step 1: Load dataset
csv_path = os.path.join(os.path.dirname(__file__), "traffic_accident_data.csv")
data = pd.read_csv(csv_path)

print("✅ Dataset loaded:", csv_path)
print("Shape:", data.shape)
print("Columns:", list(data.columns))
print()

# ✅ Step 2: Prepare features and target
X = data[["speed", "density", "weather", "time"]]
y = data["accident"]

# ✅ Step 3: Split into train/test
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# ✅ Step 4: Train model with XGBoost
model = XGBClassifier(
    n_estimators=250,
    learning_rate=0.05,
    max_depth=8,
    subsample=0.8,
    colsample_bytree=0.8,
    random_state=42,
    eval_metric="logloss",
)
model.fit(X_train, y_train)

# ✅ Step 5: Evaluate performance
y_pred = model.predict(X_test)
y_prob = model.predict_proba(X_test)[:, 1]

accuracy = accuracy_score(y_test, y_pred)
roc_auc = roc_auc_score(y_test, y_prob)

print(f"🎯 Model Accuracy: {accuracy*100:.2f}%")
print(f"🎯 ROC-AUC Score: {roc_auc:.3f}")
print("\nConfusion Matrix:\n", confusion_matrix(y_test, y_pred))
print("\nClassification Report:\n", classification_report(y_test, y_pred, digits=3))

# ✅ Step 6: Save model
model_path = os.path.join(os.path.dirname(__file__), "model.pkl")
joblib.dump(model, model_path)
print("\n✅ Model saved to:", model_path)

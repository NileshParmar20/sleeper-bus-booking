import joblib
import pandas as pd
import numpy as np
import os
from sklearn.metrics import mean_absolute_error, r2_score, mean_squared_error

# Absolute pathing for the model
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, 'bus_model.pkl')

def evaluate_model():
    # 1. Load the trained model
    try:
        model = joblib.load(MODEL_PATH)
        print("✅ Model loaded successfully.")
    except:
        print("❌ Model file not found. Run training script first.")
        return

    # 2. Generate a "Test Dataset" (Simulating real-world unseen data)
    # We use the same feature logic as training to see if the model learned the patterns
    np.random.seed(42)
    num_samples = 200
    
    # Random features: [days_before, boarding_id, dropping_id, avail_seats, dow, is_weekend, ratio]
    X_test = np.random.rand(num_samples, 7)
    X_test[:, 0] *= 30  # Days before (0-30)
    X_test[:, 3] *= 40  # Seats (0-40)
    X_test[:, 5] = np.random.randint(0, 2, num_samples) # Weekend
    
    # 3. Create the "Ground Truth" (The actual outcome we expect)
    # This uses the same formula your training script used to define 'y'
    y_true = (X_test[:, 0] * 1.2 + X_test[:, 3] * 1.1 - X_test[:, 5] * 8 + 50)
    y_true = np.clip(y_true, 0, 100)

    # 4. Make Predictions
    y_pred = model.predict(X_test)

    # 5. Calculate Metrics
    mae = mean_absolute_error(y_true, y_pred)
    mse = mean_squared_error(y_true, y_pred)
    r2 = r2_score(y_true, y_pred)

    print("\n--- 📊 Model Performance Metrics ---")
    print(f"Mean Absolute Error (MAE): {mae:.4f}")
    print(f"Mean Squared Error (MSE): {mse:.4f}")
    print(f"R-squared Score (R2): {r2:.4f}")
    
    if r2 > 0.9:
        print("🌟 Conclusion: The model is highly accurate!")
    else:
        print("⚠️ Conclusion: The model might need more diverse training data.")

if __name__ == "__main__":
    evaluate_model()
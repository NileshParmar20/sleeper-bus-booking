import numpy as np
from sklearn.ensemble import RandomForestRegressor
import joblib
import os

def train():
    # Get current directory to ensure file saves locally
    base_dir = os.path.dirname(os.path.abspath(__file__))
    model_path = os.path.join(base_dir, 'bus_model.pkl')

    # 1. Create Mock Data using NumPy (No column names)
    data_size = 1000
    np.random.seed(42)

    # Features: days_before, board, drop, avail, dow, weekend, ratio
    X = np.column_stack([
        np.random.randint(1, 31, data_size),      # days_before
        np.random.randint(1, 5, data_size),       # boarding
        np.random.randint(1, 5, data_size),       # dropping
        np.random.randint(1, 41, data_size),      # availability
        np.random.randint(0, 7, data_size),       # day_of_week
        np.random.randint(0, 2, data_size),       # is_weekend
        np.random.uniform(0.1, 1.0, data_size)    # ratio
    ])

    # 2. Target Logic
    y = (X[:, 0] * 1.2 + X[:, 3] * 1.1 - X[:, 5] * 8 + 50).clip(45, 99)

    # 3. Train
    model = RandomForestRegressor(n_estimators=100, random_state=42)
    model.fit(X, y)

    # 4. Save
    joblib.dump(model, model_path)
    print(f"✅ Model saved successfully at: {model_path}")

if __name__ == "__main__":
    train()
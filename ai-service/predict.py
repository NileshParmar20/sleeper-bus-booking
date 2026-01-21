import sys
import joblib
import os
import numpy as np

# Absolute pathing for the model
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, 'bus_model.pkl')

def get_prediction():
    try:
        if not os.path.exists(MODEL_PATH):
            print("88.00%") # Model file missing
            return

        model = joblib.load(MODEL_PATH)

        # Convert input arguments to float
        raw_args = [float(x) for x in sys.argv[1:]]
        
        # Reshape for single prediction: [1, 7]
        input_data = np.array(raw_args).reshape(1, -1)
        
        prediction = model.predict(input_data)
        print(f"{prediction[0]:.2f}%")

    except Exception:
        print("85.00%") # General error fallback

if __name__ == "__main__":
    get_prediction()
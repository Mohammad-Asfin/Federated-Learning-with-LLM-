import pandas as pd
import numpy as np
from model.local_model import LocalModel
import pickle
import os

def load_global_model(weights_path=None):
    """
    Load global model from weights
    """
    model = LocalModel()
    
    if weights_path and os.path.exists(weights_path):
        with open(weights_path, 'rb') as f:
            weights = pickle.load(f)
            model.set_weights(weights)
    else:
        # Use default weights (would come from database in production)
        default_weights = {
            'coefficients': [[0.1, 0.2, 0.3, 0.4]],
            'intercept': [0.5]
        }
        model.set_weights(default_weights)
    
    return model

def predict_risk(input_data, model=None):
    """
    Make risk prediction for given input
    """
    if model is None:
        model = load_global_model()
    
    # Convert input to array
    if isinstance(input_data, dict):
        features = np.array([[
            input_data.get('age', 0),
            input_data.get('bp', 0),
            input_data.get('cholesterol', 0),
            input_data.get('diabetes', 0)
        ]])
    else:
        features = np.array(input_data).reshape(1, -1)
    
    # Predict
    prediction = model.predict(features)[0]
    probabilities = model.predict_proba(features)[0]
    confidence = max(probabilities)
    
    # Determine risk level
    risk_level = 'high' if prediction == 1 else 'low'
    if prediction == 1 and confidence < 0.7:
        risk_level = 'medium'
    
    return {
        'prediction': int(prediction),
        'riskLevel': risk_level,
        'confidence': float(confidence),
        'probabilities': {
            'low_risk': float(probabilities[0]),
            'high_risk': float(probabilities[1])
        }
    }

if __name__ == '__main__':
    # Test prediction
    test_input = {
        'age': 65,
        'bp': 150,
        'cholesterol': 250,
        'diabetes': 1
    }
    
    result = predict_risk(test_input)
    print(f"Prediction: {result}")


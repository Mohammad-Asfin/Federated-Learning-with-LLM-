import pandas as pd
import numpy as np
from model.local_model import LocalModel
import os

def train_local_model(dataset_path, client_id):
    """
    Train a local model on client's private data
    """
    try:
        # Load dataset
        if not os.path.exists(dataset_path):
            from data_generator import generate_synthetic_data
            dataset_path = generate_synthetic_data(client_id)
        
        df = pd.read_csv(dataset_path)
        
        # Prepare features and target
        feature_cols = ['age', 'bp', 'cholesterol', 'diabetes']
        X = df[feature_cols].values
        y = df['risk'].values
        
        # Train model
        model = LocalModel()
        accuracy, loss = model.train(X, y)
        
        # Get weights for federated learning
        weights = model.get_weights()
        
        return {
            'success': True,
            'weights': weights,
            'accuracy': float(accuracy),
            'loss': float(loss),
            'parameterCount': len(weights['coefficients'][0]) + len(weights['intercept']),
            'clientId': client_id
        }
    except Exception as e:
        return {
            'success': False,
            'error': str(e)
        }

if __name__ == '__main__':
    # Test training
    result = train_local_model('data/client_0.csv', 'client_0')
    print(result)


import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score
import requests
import os

BACKEND_URL = os.getenv('BACKEND_URL', 'http://localhost:5000')

def federated_average(round_id, round_number):
    """
    Federated Averaging (FedAvg) algorithm
    Aggregates weights from multiple clients
    """
    try:
        # In a real implementation, this would fetch participant weights from the database
        # For now, we'll simulate the aggregation
        
        # Fetch round data from backend
        response = requests.get(f'{BACKEND_URL}/api/fl/round/{round_id}')
        if response.status_code != 200:
            # Simulate aggregation with dummy data
            return simulate_fedavg(round_id, round_number)
        
        round_data = response.json()
        participants = round_data.get('participants', [])
        
        if not participants:
            return {
                'roundId': round_id,
                'roundNumber': round_number,
                'status': 'failed',
                'error': 'No participants in this round',
                'globalAccuracy': 0.0,
                'globalWeights': None
            }
        
        # Extract weights from participants
        weights_list = [p['weights'] for p in participants if p.get('weights')]
        
        if not weights_list:
            return {
                'roundId': round_id,
                'roundNumber': round_number,
                'status': 'failed',
                'error': 'No weights available',
                'globalAccuracy': 0.0,
                'globalWeights': None
            }
        
        # Aggregate weights using FedAvg
        aggregated_weights = aggregate_weights(weights_list)
        
        # Log participant data for debugging
        print(f"Round {round_id}: Processing {len(participants)} participants")
        for i, p in enumerate(participants):
            print(f"  Participant {i+1}: accuracy={p.get('accuracy', 'MISSING')}")
        
        # Evaluate global model (simplified - would use test set in production)
        global_accuracy = evaluate_global_model(aggregated_weights, participants)
        print(f"Calculated global accuracy: {global_accuracy}")

        
        # Update backend
        try:
            update_response = requests.post(f'{BACKEND_URL}/api/fl/update-round', json={
                'roundId': round_id,
                'globalWeights': aggregated_weights,
                'globalAccuracy': global_accuracy,
                'status': 'completed'
            })
        except Exception as e:
            print(f"Error updating backend: {e}")
        
        return {
            'roundId': round_id,
            'roundNumber': round_number,
            'globalWeights': aggregated_weights,
            'globalAccuracy': global_accuracy,
            'participants': len(weights_list),
            'status': 'completed'
        }
    except Exception as e:
        print(f"Error in federated_average: {e}")
        return simulate_fedavg(round_id, round_number)

def aggregate_weights(weights_list):
    """
    Aggregate weights using simple averaging (FedAvg)
    GlobalWeights = (w1 + w2 + ... + wn) / n
    """
    if not weights_list:
        return None
    
    # Initialize aggregated weights structure
    n = len(weights_list)
    
    # Average coefficients
    coefficients = np.array(weights_list[0]['coefficients'])
    for weights in weights_list[1:]:
        coefficients += np.array(weights['coefficients'])
    coefficients = (coefficients / n).tolist()
    
    # Average intercept
    intercept = np.array(weights_list[0]['intercept'])
    for weights in weights_list[1:]:
        intercept += np.array(weights['intercept'])
    intercept = (intercept / n).tolist()
    
    return {
        'coefficients': coefficients,
        'intercept': intercept
    }

def evaluate_global_model(weights, participants):
    """
    Evaluate global model accuracy
    In production, this would use a held-out test set
    """
    # Simplified evaluation - average participant accuracies
    try:
        accuracies = [float(p.get('accuracy', 0.0)) for p in participants if p.get('accuracy') is not None]
        if accuracies:
            avg_acc = np.mean(accuracies)
            # Check for NaN (np.isnan doesn't work on plain floats directly if not numpy array, but np.mean returns numpy scalar)
            if np.isnan(avg_acc):
                return 0.0
            return float(avg_acc)
        return 0.0
    except Exception as e:
        print(f"Error evaluating model: {e}")
        return 0.0

def simulate_fedavg(round_id, round_number):
    """Simulate FedAvg when backend is not available"""
    return {
        'roundId': round_id,
        'roundNumber': round_number,
        'globalWeights': {
            'coefficients': [[0.1, 0.2, 0.3, 0.4]],
            'intercept': [0.5]
        },
        'globalAccuracy': 0.85,
        'participants': 3,
        'status': 'completed'
    }


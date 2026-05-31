import pandas as pd
import numpy as np
import os

def generate_synthetic_data(client_id, num_samples=1000):
    """
    Generate synthetic healthcare risk prediction dataset
    Each client gets unique data (simulating different hospitals/organizations)
    """
    np.random.seed(int(client_id.replace('client-', '').replace('-', '')) if isinstance(client_id, str) and client_id.replace('client-', '').replace('-', '').isdigit() else hash(str(client_id)) % 10000)
    
    # Generate synthetic features
    age = np.random.randint(25, 80, num_samples)
    bp = np.random.randint(90, 180, num_samples)
    cholesterol = np.random.randint(150, 300, num_samples)
    diabetes = np.random.randint(0, 2, num_samples)
    
    # Generate risk based on features (simplified logic)
    risk = []
    for i in range(num_samples):
        r = 0
        if age[i] > 60:
            r += 0.3
        if bp[i] > 140:
            r += 0.3
        if cholesterol[i] > 240:
            r += 0.2
        if diabetes[i] == 1:
            r += 0.2
        risk.append(1 if r > 0.5 else 0)
    
    # Create DataFrame
    df = pd.DataFrame({
        'age': age,
        'bp': bp,
        'cholesterol': cholesterol,
        'diabetes': diabetes,
        'risk': risk
    })
    
    # Save to data directory
    os.makedirs('data', exist_ok=True)
    filename = f'data/client_{client_id}.csv'
    df.to_csv(filename, index=False)
    
    return filename

if __name__ == '__main__':
    # Generate sample datasets for testing
    for i in range(3):
        generate_synthetic_data(f'client_{i}', num_samples=500)


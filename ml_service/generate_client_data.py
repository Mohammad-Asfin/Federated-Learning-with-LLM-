import pandas as pd
import numpy as np
import os

def generate_data(filename, n_samples=1000):
    np.random.seed(42)
    age = np.random.randint(20, 80, n_samples)
    bp = np.random.randint(90, 180, n_samples)
    cholesterol = np.random.randint(150, 300, n_samples)
    diabetes = np.random.randint(0, 2, n_samples)
    
    # Simple risk calculation logic for demonstration
    risk = []
    for i in range(n_samples):
        r = 0
        if age[i] > 60: r += 0.3
        if bp[i] > 140: r += 0.3
        if cholesterol[i] > 240: r += 0.2
        if diabetes[i] == 1: r += 0.2
        risk.append(1 if r > 0.5 else 0)

    df = pd.DataFrame({
        'age': age,
        'bp': bp,
        'cholesterol': cholesterol,
        'diabetes': diabetes,
        'risk': risk
    })
    
    os.makedirs('data', exist_ok=True)
    out_path = os.path.join('data', filename)
    df.to_csv(out_path, index=False)
    print(f"Generated {out_path}")

if __name__ == "__main__":
    generate_data('client_dataset.csv')

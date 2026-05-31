import csv
import random
import os

def generate_csv(filename, n_samples=1000):
    header = ['age', 'bp', 'cholesterol', 'diabetes', 'risk']
    data = []
    
    random.seed(42)
    
    for _ in range(n_samples):
        age = random.randint(20, 80)
        bp = random.randint(90, 180)
        cholesterol = random.randint(150, 300)
        diabetes = random.randint(0, 1) # 0 or 1
        
        # Simple risk logic
        r = 0
        if age > 60: r += 0.3
        if bp > 140: r += 0.3
        if cholesterol > 240: r += 0.2
        if diabetes == 1: r += 0.2
        
        risk = 1 if r > 0.5 else 0
        
        data.append([age, bp, cholesterol, diabetes, risk])
        
    os.makedirs('data', exist_ok=True)
    out_path = os.path.join('data', filename)
    
    with open(out_path, 'w', newline='') as f:
        writer = csv.writer(f)
        writer.writerow(header)
        writer.writerows(data)
        
    print(f"Generated {out_path}")

if __name__ == "__main__":
    generate_csv('client_dataset.csv')

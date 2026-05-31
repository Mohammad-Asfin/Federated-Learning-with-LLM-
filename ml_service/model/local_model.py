import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, log_loss
import pickle
import os

class LocalModel:
    def __init__(self):
        self.model = LogisticRegression(max_iter=1000, random_state=42)
        self.weights = None
        self.accuracy = 0.0
        self.loss = 0.0
        
    def train(self, X, y):
        """Train the local model"""
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        self.model.fit(X_train, y_train)
        
        # Evaluate
        y_pred = self.model.predict(X_test)
        self.accuracy = accuracy_score(y_test, y_pred)
        
        y_pred_proba = self.model.predict_proba(X_test)
        self.loss = log_loss(y_test, y_pred_proba)
        
        # Extract weights (coefficients and intercept)
        self.weights = {
            'coefficients': self.model.coef_.tolist(),
            'intercept': self.model.intercept_.tolist(),
        }
        
        return self.accuracy, self.loss
    
    def get_weights(self):
        """Get model weights for federated learning"""
        return self.weights
    
    def set_weights(self, weights):
        """Set model weights from federated aggregation"""
        if weights:
            self.model.coef_ = np.array(weights['coefficients'])
            self.model.intercept_ = np.array(weights['intercept'])
            self.weights = weights
    
    def predict(self, X):
        """Make predictions"""
        return self.model.predict(X)
    
    def predict_proba(self, X):
        """Get prediction probabilities"""
        return self.model.predict_proba(X)


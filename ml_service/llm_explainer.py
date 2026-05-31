import os
from transformers import pipeline, AutoTokenizer, AutoModelForSeq2SeqLM
import torch

class LLMExplainer:
    def __init__(self):
        """
        Initialize LLM for explanations
        Uses FLAN-T5 for local inference, can fallback to GPT API
        """
        self.model = None
        self.tokenizer = None
        self.use_local = os.getenv('USE_LOCAL_LLM', 'true').lower() == 'true'
        self.gpt_api_key = os.getenv('OPENAI_API_KEY', '')
        
        if self.use_local:
            try:
                # Load FLAN-T5 model (smaller, faster for local use)
                model_name = "google/flan-t5-base"
                self.tokenizer = AutoTokenizer.from_pretrained(model_name)
                self.model = AutoModelForSeq2SeqLM.from_pretrained(model_name)
                print("Loaded FLAN-T5 model for local LLM")
            except Exception as e:
                print(f"Error loading local LLM: {e}")
                self.use_local = False
    
    def explain_prediction(self, input_data, prediction, confidence):
        """
        Generate explanation for a prediction using LLM
        """
        if isinstance(input_data, dict):
            input_str = f"Age: {input_data.get('age', 'N/A')}, BP: {input_data.get('bp', 'N/A')}, Cholesterol: {input_data.get('cholesterol', 'N/A')}, Diabetes: {input_data.get('diabetes', 'N/A')}"
        else:
            input_str = str(input_data)
        
        prompt = f"""Explain why the healthcare risk prediction model predicted "{prediction}" with {confidence*100:.2f}% confidence for a patient with: {input_str}.
        
Provide a clear, understandable explanation in 2-3 sentences."""
        
        if self.use_local and self.model:
            return self._generate_local(prompt)
        else:
            return self._generate_fallback(input_data, prediction, confidence)
    
    def generate_summary(self, predictions):
        """
        Generate summary of predictions using LLM
        """
        high_risk = sum(1 for p in predictions if p.get('riskLevel') == 'high')
        medium_risk = sum(1 for p in predictions if p.get('riskLevel') == 'medium')
        low_risk = sum(1 for p in predictions if p.get('riskLevel') == 'low')
        total = len(predictions)
        
        prompt = f"""Summarize the following healthcare risk predictions:
- Total predictions: {total}
- High risk: {high_risk}
- Medium risk: {medium_risk}
- Low risk: {low_risk}

Provide a concise summary in 3-4 sentences."""
        
        if self.use_local and self.model:
            return self._generate_local(prompt)
        else:
            return self._generate_summary_fallback(high_risk, medium_risk, low_risk, total)
    
    def chat(self, message, conversation_history):
        """
        Chat with LLM about the model, predictions, or federated learning
        """
        context = "You are an AI assistant for a Privacy-Preserving Federated Learning Platform. You help users understand model predictions, federated learning concepts, and provide insights about healthcare risk predictions."
        
        prompt = f"{context}\n\nUser: {message}\n\nAssistant:"
        
        if self.use_local and self.model:
            return self._generate_local(prompt)
        else:
            return self._generate_chat_fallback(message)
    
    def _generate_local(self, prompt):
        """Generate response using local FLAN-T5 model"""
        try:
            inputs = self.tokenizer(prompt, return_tensors="pt", max_length=512, truncation=True)
            outputs = self.model.generate(
                inputs["input_ids"],
                max_length=200,
                num_beams=4,
                early_stopping=True
            )
            response = self.tokenizer.decode(outputs[0], skip_special_tokens=True)
            return response
        except Exception as e:
            print(f"Error in local LLM generation: {e}")
            return "I apologize, but I'm having trouble generating a response right now."
    
    def _generate_fallback(self, input_data, prediction, confidence):
        """Fallback explanation without LLM"""
        if isinstance(input_data, dict):
            factors = []
            if input_data.get('age', 0) > 60:
                factors.append("advanced age")
            if input_data.get('bp', 0) > 140:
                factors.append("elevated blood pressure")
            if input_data.get('cholesterol', 0) > 240:
                factors.append("high cholesterol")
            if input_data.get('diabetes', 0) == 1:
                factors.append("diabetes")
            
            if factors:
                reason = ", ".join(factors)
                return f"The model predicted '{prediction}' with {confidence*100:.2f}% confidence based on the following risk factors: {reason}. These factors collectively indicate an increased health risk that warrants attention."
            else:
                return f"The model predicted '{prediction}' with {confidence*100:.2f}% confidence. The patient's current metrics are within normal ranges, indicating lower risk."
        return f"Prediction: {prediction} with {confidence*100:.2f}% confidence."
    
    def _generate_summary_fallback(self, high, medium, low, total):
        """Fallback summary without LLM"""
        return f"Summary of {total} predictions: {high} high risk cases ({high/total*100:.1f}%), {medium} medium risk cases ({medium/total*100:.1f}%), and {low} low risk cases ({low/total*100:.1f}%). The distribution suggests {'a concerning number of high-risk cases' if high > total*0.3 else 'a relatively balanced risk profile'}."
    
    def _generate_chat_fallback(self, message):
        """Fallback chat response without LLM"""
        message_lower = message.lower()
        
        if 'federated learning' in message_lower or 'fl' in message_lower:
            return "Federated Learning is a privacy-preserving machine learning approach where multiple clients train models on their local data without sharing raw data. Only model weights are aggregated to create a global model."
        elif 'privacy' in message_lower:
            return "This platform ensures privacy by never sharing raw data. Only model weights (parameters) are sent to the server for aggregation. Your sensitive information stays on your local system."
        elif 'prediction' in message_lower or 'risk' in message_lower:
            return "The model predicts healthcare risk based on factors like age, blood pressure, cholesterol, and diabetes status. High risk indicates multiple concerning factors, while low risk suggests healthier metrics."
        else:
            return "I can help you understand federated learning, model predictions, privacy features, or answer questions about the platform. What would you like to know?"


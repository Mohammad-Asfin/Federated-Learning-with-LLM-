from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from dotenv import load_dotenv
from train import train_local_model
from model.fedavg import federated_average
from llm_explainer import LLMExplainer
from data_generator import generate_synthetic_data

load_dotenv()

app = Flask(__name__)
CORS(app)

llm_explainer = LLMExplainer()

@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'healthy'})

@app.route('/train/local', methods=['POST'])
def train_local():
    try:
        data = request.json
        client_id = data.get('clientId')
        dataset_path = data.get('datasetPath')
        
        # Generate synthetic data if dataset doesn't exist
        if not os.path.exists(dataset_path):
            dataset_path = generate_synthetic_data(client_id)
        
        result = train_local_model(dataset_path, client_id)
        return jsonify(result)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/fl/aggregate', methods=['POST'])
def aggregate():
    try:
        data = request.json
        round_id = data.get('roundId')
        round_number = data.get('roundNumber')
        
        # This would typically fetch weights from database
        # For now, we'll simulate aggregation
        result = federated_average(round_id, round_number)
        return jsonify(result)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/llm/explain', methods=['POST'])
def explain():
    try:
        data = request.json
        input_data = data.get('inputData')
        prediction = data.get('prediction')
        confidence = data.get('confidence')
        
        explanation = llm_explainer.explain_prediction(input_data, prediction, confidence)
        return jsonify({'explanation': explanation})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/llm/summary', methods=['POST'])
def summary():
    try:
        data = request.json
        predictions = data.get('predictions', [])
        
        summary_text = llm_explainer.generate_summary(predictions)
        return jsonify({'summary': summary_text})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/llm/chat', methods=['POST'])
def chat():
    try:
        data = request.json
        message = data.get('message')
        conversation_history = data.get('conversationHistory', [])
        
        response = llm_explainer.chat(message, conversation_history)
        return jsonify({'response': response})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5001))
    app.run(host='0.0.0.0', port=port, debug=True)


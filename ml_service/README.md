# ML Service - Federated Learning & LLM

Python microservice for federated learning and LLM-powered explanations.

## Features

- **Local Model Training**: Train models on client data
- **FedAvg Algorithm**: Federated averaging for weight aggregation
- **LLM Integration**: FLAN-T5 for local explanations, optional GPT API
- **Synthetic Data Generation**: Generate healthcare risk prediction datasets

## Setup

```bash
# Install dependencies
pip install -r requirements.txt

# Run service
python app.py
```

## Endpoints

- `POST /train/local` - Train local model
- `POST /fl/aggregate` - Aggregate weights using FedAvg
- `POST /llm/explain` - Generate prediction explanation
- `POST /llm/summary` - Generate summary
- `POST /llm/chat` - Chat with AI assistant

## Model

Uses Logistic Regression for healthcare risk prediction:
- Features: age, bp, cholesterol, diabetes
- Target: risk (0 = low, 1 = high)


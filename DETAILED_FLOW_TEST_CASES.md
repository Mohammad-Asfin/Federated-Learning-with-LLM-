# Project Flow Test Cases Report

This document outlines the end-to-end flow test cases for the **Privacy-Preserving Federated Learning Platform**. These test cases focus on user interactions, data inputs, expected results, and screen transitions.

---

## 🔐 1. Authentication & User Management

| Test Case ID | Feature Name | Input (Data) | Expected Output (Result) | Next Screen Flow |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | **New User Registration** | Full Name, Email, Password, Role | "User registered successfully" & Account created in MongoDB | Redirects to **Login Screen** |
| **TC-02** | **Client Login** | Valid Client Credentials | JWT Token generated & Login success notification | Redirects to **Client Dashboard** |
| **TC-03** | **Admin Login** | Valid Admin Credentials | JWT Token generated & Access granted | Redirects to **Admin Dashboard** |
| **TC-04** | **Invalid Login** | Unregistered Email / Wrong Password | "Invalid credentials" error message | Stays on **Login Screen** |
| **TC-05** | **User Logout** | Click Logout Button | Auth session cleared & Token removed | Redirects to **Login Screen** |

---

## 🏛️ 2. Admin Operations & Federated Learning

| Test Case ID | Feature Name | Input (Data) | Expected Output (Result) | Next Screen Flow |
| :--- | :--- | :--- | :--- | :--- |
| **TC-06** | **Initialize Round** | Click "Start New Round" | Round ID created with status "active" in DB | Remains on **Admin Dashboard** |
| **TC-07** | **Monitor Clients** | View Dashboard | Real-time status update of online/offline clients | **Admin Dashboard** (Live UI) |
| **TC-08** | **Model Aggregation** | Click "Aggregate" (when round ends) | FedAvg logic runs; Global model weights updated | Remains on **Admin Dashboard** |

---

## 👩‍💻 3. Client Side Operations

| Test Case ID | Feature Name | Input (Data) | Expected Output (Result) | Next Screen Flow |
| :--- | :--- | :--- | :--- | :--- |
| **TC-09** | **Dataset Upload** | Select/Upload CSV File | "Dataset uploaded successfully" alert | Remains on **Client Dashboard** |
| **TC-10** | **Local Training** | Valid Data + Click "Train" | Local model weights generated on client side | Remains on **Client Dashboard** |
| **TC-11** | **Join FL Round** | Click "Participate" | Client weights sent to server for aggregation | Remains on **Client Dashboard** (Wait state) |

---

## 🤖 4. AI Insights & Chatbot

| Test Case ID | Feature Name | Input (Data) | Expected Output (Result) | Next Screen Flow |
| :--- | :--- | :--- | :--- | :--- |
| **TC-12** | **Access AI Insights** | Click "AI Insights" Tab | Insights page loads with model accuracy charts | Redirects to **Insights Page** |
| **TC-13** | **Ask AI Chatbot** | "Explain my risk factors" (Query) | LLM (FLAN-T5) generates natural language summary | Chat interface updates with response |
| **TC-14** | **Risk Summary** | View Prediction Result | Detailed explanation of prediction (High/Low) | Remains on **Insights Page** |

---

## 🛡️ 5. Security & Access Control

| Test Case ID | Feature Name | Input (Data) | Expected Output (Result) | Next Screen Flow |
| :--- | :--- | :--- | :--- | :--- |
| **TC-15** | **Protected Access** | Try accessing `/admin` as Client | "Unauthorized access" or automatic redirect | Redirects to **Client Dashboard** |
| **TC-16** | **Private Training** | Start local training | Training runs; Raw data is NOT sent to server | Remains on **Client Dashboard** |

---
**Note:** These test cases are designed for walkthrough and presentation purposes to demonstrate the system logic and screen transitions.

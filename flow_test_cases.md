# Application Flow Test Cases

This document outlines the high-level functional flows of the application. These test cases focus on user interactions, inputs, outputs, and screen transitions.

---

## 1. User Registration Flow
**Goal:** To allow a new user to create a client account.

| Step | Action | Input | Expected Output / Result |
| :--- | :--- | :--- | :--- |
| 1 | Navigate to `/register` | N/A | Registration form is displayed with Name, Email, and Password fields. |
| 2 | Enter details | Name, Email, Password | Form fields are filled; "Register" button becomes active. |
| 3 | Click "Register" | Click Button | User is created in the database (default role: client). |
| 4 | Success Result | N/A | Redirected to Client Dashboard (`/client`) with a success message/token. |

---

## 2. User Login Flow (Client)
**Goal:** To allow an existing client user to access their dashboard.

| Step | Action | Input | Expected Output / Result |
| :--- | :--- | :--- | :--- |
| 1 | Navigate to `/login` | N/A | Login form is displayed with Email and Password fields. |
| 2 | Enter Client credentials | Email (client), Password | Credentials are entered. |
| 3 | Click "Login" | Click Button | Authentication is successful. |
| 4 | Success Result | N/A | Redirected to Client Dashboard (`/client`). |

---

## 3. User Login Flow (Admin)
**Goal:** To allow an admin user to access the management dashboard.

| Step | Action | Input | Expected Output / Result |
| :--- | :--- | :--- | :--- |
| 1 | Navigate to `/login` | N/A | Login form is displayed. |
| 2 | Enter Admin credentials | Email (admin), Password | Credentials are entered. |
| 3 | Click "Login" | Click Button | Authentication is successful. |
| 4 | Success Result | N/A | Redirected to Admin Dashboard (`/admin`). |

---

## 4. Admin Dashboard Navigation
**Goal:** To verify admin functionality access.

| Step | Action | Input | Expected Output / Result |
| :--- | :--- | :--- | :--- |
| 1 | Access `/admin` | N/A | Dashboard loads showing registered clients and active rounds. |
| 2 | Start Round | Click "Start New Round" | A new Federated Learning round is initialized. |
| 3 | Aggregate Round | Click "Aggregate" | The global model is updated based on client weights. |

---

## 5. Insights AI Flow
**Goal:** To verify access to AI-driven insights.

| Step | Action | Input | Expected Output / Result |
| :--- | :--- | :--- | :--- |
| 1 | Navigate to `/insights` | N/A | Insights page loads. |
| 2 | View Model Progress | N/A | AI-generated visualizations or metrics of the global model are displayed. |

---

## 6. Protected Route Flow (Unauthorized Access)
**Goal:** To ensure security for admin/client pages.

| Step | Action | Input | Expected Output / Result |
| :--- | :--- | :--- | :--- |
| 1 | Try to access `/admin` as Client | Navigate to URL | User is blocked or redirected to `/client` or `/login`. |
| 2 | Try to access `/client` without Login | Navigate to URL | User is redirected to `/login`. |

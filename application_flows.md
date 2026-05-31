# TEST CASES

| Test Case ID | Feature | Input (Data) | Expected Output (Result) | Next Screen |
| :--- | :--- | :--- | :--- | :--- |
| TC-01 | **User Registration** | Full Name, Email, Password, Role (e.g., Client) | "User registered successfully" message + Account created in DB | Login Screen |
| TC-02 | **User Login** | Registered Email & Password | JWT Token received + "Login successful" notification. | User Dashboard |
| TC-03 | **Invalid Login** | Wrong Password / Unregistered Email | "Invalid credentials" error message. | Stay on Login |
| TC-04 | **Start FL Round** | Admin logged in | Click "Start New Round" | Round status updated to "in-progress" in DB. | Admin Dashboard |
| TC-05 | **Aggregate Round** | Active round + participants | Click "Aggregate Round" | Global Model updated + Round status "completed". | Admin Dashboard |
| TC-06 | **Dataset Upload** | Select a CSV file (e.g., data.csv) | "Dataset uploaded successfully" alert. | Client Dashboard |
| TC-07 | **Local Training** | Valid dataset uploaded | Click "Start Local Training" | Training history updated with new metrics. | Client Dashboard |
| TC-08 | **FL Participation** | Active round started by Admin | Click "Participate in FL" | "Successfully joined" alert + wait state. | Client Dashboard |
| TC-09 | **User Logout** | Auth Session active | Click Logout Button | Tokens cleared from local storage. | Login Screen |

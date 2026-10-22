# OTP Generator & Email Verification System

A full-stack web application that generates a 4-digit OTP, sends it to the user's email address using Gmail SMTP, and verifies the OTP to complete account signup.

---

## 🚀 Features

- **Email Verification**: Sends a real 4-digit OTP to the user's inbox using Gmail SMTP.
- **Auto-jumping OTP Inputs**: Clean 4-box OTP input that automatically moves to the next box as you type.
- **Show / Hide Password**: Toggle button to view or hide password while typing.
- **User Registration**: Saves registered users (email & password) into a SQLite database once the OTP is verified.
- **FastAPI Backend**: Fast, lightweight REST API with CORS support.

---

## 🛠️ Tech Stack

- **Frontend**: React, TypeScript, Vite, Vanilla CSS
- **Backend**: FastAPI, Python, SQLite, SQLAlchemy
- **Email Service**: Gmail SMTP (`smtplib` with Google App Password)

---

## 📁 Project Structure

```text
otpgenerator/
├── backend/
│   ├── main.py              # FastAPI endpoints (/send-otp and /signup)
│   ├── mailer.py            # Gmail SMTP sending function
│   ├── database.py          # SQLite database connection
│   ├── models.py            # User database model
│   ├── requirements.txt     # Python dependencies
│   └── .env.example         # Sample environment variables
│
└── frontend/
    ├── src/
    │   ├── App.tsx          # Main signup & OTP component
    │   ├── App.css          # Styling for centered form & OTP boxes
    │   └── main.tsx         # Entry point
    ├── package.json
    └── vite.config.ts
```

---

## ⚙️ How to Run Locally

### 1. Backend Setup

1. Open terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   .\venv\Scripts\activate
   ```

3. Install required packages:
   ```bash
   pip install -r requirements.txt
   ```

4. Create a `.env` file inside the `backend` folder:
   ```env
   GMAIL_USER=your_email@gmail.com
   GMAIL_APP_PASSWORD=your_16_digit_app_password
   ```

5. Start the FastAPI server:
   ```bash
   python -m uvicorn main:app --reload
   ```
   Backend will run on: `http://127.0.0.1:8000`

---

### 2. Frontend Setup

1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   Frontend will run on: `http://localhost:5173`

---

## 📌 How It Works

1. Enter your email and click **Verify Email**.
2. The backend generates a random 4-digit OTP and sends it to your email via Gmail SMTP.
3. Check your inbox, enter the 4 numbers in the input boxes, and choose a password.
4. Click **Sign Up**. The backend verifies that the OTP matches, and saves your account in SQLite!

---

## 👤 Author

**Aravind**

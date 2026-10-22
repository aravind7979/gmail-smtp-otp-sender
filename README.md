# 🛡️ OTP Authentication & Email Dispatch Server

[![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/Frontend-React%2018%20+%20TS-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![SQLite](https://img.shields.io/badge/Database-SQLite%203-003B57?style=for-the-badge&logo=sqlite&logoColor=white)](https://www.sqlite.org/)
[![Vite](https://img.shields.io/badge/Bundler-Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![SMTP](https://img.shields.io/badge/Mail_Protocol-Gmail_SMTP_SSL-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](https://support.google.com/mail/answer/185833)

A full-stack, decoupled authentication engine demonstrating automated **One-Time Password (OTP) generation**, secure transmission over **Gmail SMTP (SSL Port 465)**, and transactional user onboarding.

Built with **FastAPI** for high-throughput asynchronous API handling, **SQLAlchemy ORM** for persistent data management, and **React + TypeScript** for a responsive verification client.

---

## 🏛️ System Architecture

```mermaid
sequenceDiagram
    autonumber
    actor User as User / Browser
    participant UI as React Client (Vite)
    participant API as FastAPI Server
    participant SMTP as Google SMTP (SSL:465)
    participant DB as SQLite (SQLAlchemy)

    Note over User, UI: Step 1: Request Verification Code
    User->>UI: Enters Email & clicks "Verify Email"
    UI->>API: POST /send-otp { email }
    API->>API: Generate 4-digit cryptographically random OTP
    API->>API: Store OTP in ephemeral in-memory cache
    API->>SMTP: Connect via SSL & dispatch MIME email
    SMTP-->>User: Delivers OTP into user's Inbox
    API-->>UI: 200 OK {"message": "OTP sent successfully"}

    Note over User, UI: Step 2: Validate & Commit Registration
    User->>UI: Enters 4-digit OTP & Password
    UI->>API: POST /signup { email, otp, password }
    API->>API: Validate entered OTP against cached state
    alt OTP Invalid or Expired
        API-->>UI: 400 Bad Request ("Invalid or expired OTP")
    else OTP Verified
        API->>DB: Check if user exists & insert new User record
        DB-->>API: User record committed (ID returned)
        API->>API: Invalidate & purge OTP from cache
        API-->>UI: 201 Created {"message": "Account created successfully!"}
    end
```

---

## 🚀 Key Engineering Highlights

- **Direct SSL Socket Communication**: Integrates low-latency mail transport using Python's native `smtplib` and MIME structure with Google's TLS/SSL authenticated relays.
- **Ephemeral OTP State Management**: Isolates short-lived verification codes in server memory with automatic eviction upon successful registration to mitigate replay attacks.
- **Split-Digit Input UX**: Custom React auto-advancing 4-digit input fields with backspace regression, paste support, and interactive state feedback.
- **Data Persistence**: Relational storage backed by SQLite and managed through SQLAlchemy Declarative ORM models.
- **Decoupled Architecture**: Strict CORS-governed REST API contract ensuring full separation of concerns between client and server layers.

---

## 📡 REST API Specification

### 1. Root Health Check
- **`GET /`**
- **Description**: Verifies backend server availability.
- **Response**: `200 OK`
```json
{
  "message": "Hello Aravind! OTP generator and email sender backend is Running!"
}
```

---

### 2. Request Verification OTP
- **`POST /send-otp`**
- **Description**: Generates an OTP, caches it, and dispatches an email via SMTP.
- **Request Body**:
```json
{
  "email": "user@example.com"
}
```
- **Response**: `200 OK`
```json
{
  "message": "OTP sent successfully to your email"
}
```

---

### 3. Verify & Finalize Registration
- **`POST /signup`**
- **Description**: Verifies the OTP, checks for unique email constraints, and persists user credentials.
- **Request Body**:
```json
{
  "email": "user@example.com",
  "otp": 4821,
  "password": "StrongPassword123"
}
```
- **Response**: `200 OK`
```json
{
  "message": "Account created successfully!",
  "user_id": 1
}
```

---

## 🛠️ Tech Stack & Directory Structure

```text
otpgenerator/
├── backend/
│   ├── .env.example          # Environment variables template
│   ├── database.py           # SQLite engine & session management
│   ├── mailer.py             # Gmail SMTP email transmission utility
│   ├── main.py               # FastAPI routers & CORS middleware
│   ├── models.py             # SQLAlchemy User entity schema
│   └── requirements.txt      # Python dependencies
│
└── frontend/
    ├── src/
    │   ├── App.tsx           # React OTP verification & signup client
    │   ├── App.css           # Modern glassmorphism & centered card styling
    │   └── main.tsx          # React application entry point
    ├── index.html
    └── package.json
```

---

## ⚙️ Local Development Setup

### Prerequisites
- Python 3.10+
- Node.js 18+ & npm
- A Gmail account with a [Google App Password](https://myaccount.google.com/apppasswords)

### 1. Backend Setup
```bash
cd backend

# Create & activate virtual environment (Windows)
python -m venv venv
.\venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment variables
# Copy .env.example to .env and insert your Gmail App Password
cp .env.example .env

# Run FastAPI Server
python -m uvicorn main:app --reload
```
Backend will start at: `http://127.0.0.1:8000`

### 2. Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Run Vite dev server
npm run dev
```
Frontend client will start at: `http://localhost:5173`

---

## 🔒 Security Best Practices Implemented
- **Secret Isolation**: Secrets and SMTP app passwords are strictly managed via `.env` files and prevented from Git versioning via `.gitignore`.
- **Single-Use Tokens**: OTPs are evicted from cache immediately after registration validation to prevent token reuse.
- **CORS Protection**: Restricted resource access allowing requests strictly from the designated frontend origin.

---

## 👨‍💻 Author
**Aravind**  
*Computer Science & Engineering*

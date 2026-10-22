import os
import random

from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import EmailStr, BaseModel
from sqlalchemy.orm import Session
from database import SessionLocal, get_db, Base, engine
from models import User
from mailer import send_otp_email

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

@app.get("/")
def get_message():
    return {
        "message": "Hello Aravind! OTP generator and email sender backend is Running!"
    }

#____________________

class UserCreate(BaseModel):
    email: EmailStr
    otp: int
    password: str

@app.post("/signup")
def create_user(user_data: UserCreate, db: Session = Depends(get_db)):
    existing_user = db.query(User).filter(User.email == user_data.email).first()
    if existing_user:
        raise HTTPException(status_code = 400, detail = "User already registerd with this email")

    stored_otp = otp_storage.get(user_data.email)
    if not stored_otp or stored_otp != user_data.otp:
        raise HTTPException(status_code = 400, detail = "Invalid or expired OTP")

    new_user = User(
        email = user_data.email,
        password = user_data.password
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    del otp_storage[user_data.email]

    return {
        "message": "Account created successfully!", "user_id": new_user.id
    }

#__________________

class SendOtpRequest(BaseModel):
    email: EmailStr

otp_storage = {}

@app.post("/send-otp")
def send_otp(data: SendOtpRequest):
    otp = random.randint(1000, 9999)

    otp_storage[data.email] = otp
    print(f"Generated OTP for {data.email}: {otp}")

    try:
        send_otp_email(data.email, otp)

    except Exception as e:
        print("Email sending error:", e)

        return {
            "message": "OTP generated! (Check console if SMTP is not configured yet)", "otp_console": otp
        }
    return{
        "message": "OTP sent successfully to your email"
    }

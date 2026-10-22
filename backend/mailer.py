import os
import smtplib

from email.mime.text import MIMEText
from dotenv import load_dotenv


load_dotenv()

GMAIL_USER = os.getenv("GMAIL_USER")
GMAIL_APP_PASSWORD = os.getenv("GMAIL_APP_PASSWORD")

def send_otp_email(to_email: str, otp: int):
    subject = "Your Verification Code"
    body = f"Hello!\n\nYour 4-digit OTP is: {otp}\n\nThis OTP is valid for only 5 minutes."

    msg = MIMEText(body)
    msg["Subject"] = subject
    msg["From"] = GMAIL_USER
    msg["To"] = to_email

    with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
        server.login(GMAIL_USER, GMAIL_APP_PASSWORD)
        server.sendmail(GMAIL_USER, [to_email], msg.as_string())
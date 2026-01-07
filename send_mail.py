import smtplib
from email.message import EmailMessage

# Sender & Receiver
SENDER_EMAIL = "GET1"
APP_PASSWORD = "YOGISWE.@77#&7"
RECEIVER_EMAIL = "GET2"

# Create Email
msg = EmailMessage()
msg["Subject"] = "Action Required: Please Verify Your Contact Number"
msg["From"] = SENDER_EMAIL
msg["To"] = RECEIVER_EMAIL

msg.set_content("""
Dear Customer,

During a recent review of our records, we noticed that the phone number associated with your account appears to be invalid or unreachable.

To ensure uninterrupted communication, please verify and update your phone number at your convenience.


Best regards,

VETRI DQX
                
""")

# Send Email
try:
    with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
        server.login(SENDER_EMAIL, APP_PASSWORD)
        server.send_message(msg)
        print("Email sent successfully!")

except Exception as e:
    print("Error sending email:", e)

import logging
import smtplib
from email.message import EmailMessage
from .config import (
    DEMO_MODE,
    SMTP_HOST,
    SMTP_PORT,
    SMTP_USER,
    SMTP_PASSWORD,
    NOTIFY_EMAIL_TO,
    WHATSAPP_API_URL,
    WHATSAPP_API_TOKEN,
    WHATSAPP_RECIPIENT_PHONE,
)

logger = logging.getLogger("brandesk.notifications")


class NotificationService:
    """
    Integration interfaces for Email (SMTP) and WhatsApp Business API.
    Always disabled when DEMO_MODE is true so no external messages are sent
    in public portfolio demonstrations.
    """

    @staticmethod
    def notify_new_inquiry(inquiry) -> dict:
        if DEMO_MODE:
            return {"email": "disabled_in_demo", "whatsapp": "disabled_in_demo"}
        email_status = NotificationService._send_email(
            subject=f"New Test Inquiry: {inquiry.service}",
            body=(
                f"Name: {inquiry.name}\n"
                f"Email: {inquiry.email}\n"
                f"Phone: {inquiry.phone}\n"
                f"Service: {inquiry.service}\n"
                f"Message:\n{inquiry.message}"
            ),
        )
        whatsapp_status = NotificationService._send_whatsapp(
            f"New Test Inquiry from {inquiry.name} ({inquiry.phone}) for {inquiry.service}."
        )
        return {"email": email_status, "whatsapp": whatsapp_status}

    @staticmethod
    def _send_email(subject: str, body: str) -> str:
        if DEMO_MODE or not (SMTP_HOST and SMTP_USER and SMTP_PASSWORD and NOTIFY_EMAIL_TO):
            logger.info("Email notification skipped (%s).", subject)
            return "not_configured"
        try:
            msg = EmailMessage()
            msg["Subject"] = subject
            msg["From"] = SMTP_USER
            msg["To"] = NOTIFY_EMAIL_TO
            msg.set_content(body)
            with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=10) as server:
                server.starttls()
                server.login(SMTP_USER, SMTP_PASSWORD)
                server.send_message(msg)
            return "sent"
        except Exception as exc:
            logger.warning("Email notification failed: %s", exc)
            return "failed"

    @staticmethod
    def _send_whatsapp(text: str) -> str:
        if DEMO_MODE or not (WHATSAPP_API_URL and WHATSAPP_API_TOKEN and WHATSAPP_RECIPIENT_PHONE):
            logger.info("WhatsApp notification skipped.")
            return "not_configured"
        return "ready_with_credentials"

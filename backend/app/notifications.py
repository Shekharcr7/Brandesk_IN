import logging
import smtplib
from email.message import EmailMessage
from .config import (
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
    When credentials are not configured in environment variables, calls are
    safely logged without failing the user request.
    """

    @staticmethod
    def notify_new_inquiry(inquiry) -> dict:
        email_status = NotificationService._send_email(
            subject=f"New Brandesk {inquiry.inquiry_type.title()} Inquiry: {inquiry.service}",
            body=(
                f"Name: {inquiry.name}\n"
                f"Email: {inquiry.email}\n"
                f"Phone: {inquiry.phone}\n"
                f"Service: {inquiry.service}\n"
                f"Message:\n{inquiry.message}"
            ),
        )
        whatsapp_status = NotificationService._send_whatsapp(
            f"New Brandesk Inquiry from {inquiry.name} ({inquiry.phone}) for {inquiry.service}."
        )
        return {"email": email_status, "whatsapp": whatsapp_status}

    @staticmethod
    def _send_email(subject: str, body: str) -> str:
        if not (SMTP_HOST and SMTP_USER and SMTP_PASSWORD):
            logger.info("SMTP not configured; skipping email notification (%s).", subject)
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
        if not (WHATSAPP_API_URL and WHATSAPP_API_TOKEN):
            logger.info(
                "WhatsApp API not configured; skipping message to %s.",
                WHATSAPP_RECIPIENT_PHONE,
            )
            return "not_configured"
        # Integration point for WhatsApp Business Cloud API HTTP POST
        return "ready_with_credentials"

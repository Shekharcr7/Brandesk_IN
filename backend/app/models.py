from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Text, DateTime
from .database import Base


def utc_now():
    return datetime.now(timezone.utc)


class Inquiry(Base):
    __tablename__ = "inquiries"

    id = Column(Integer, primary_key=True, index=True)
    inquiry_type = Column(String(32), nullable=False, default="contact")
    name = Column(String(120), nullable=False)
    email = Column(String(255), nullable=False, index=True)
    phone = Column(String(40), nullable=False)
    service = Column(String(180), nullable=False)
    message = Column(Text, nullable=False)
    status = Column(String(32), nullable=False, default="new")
    created_at = Column(DateTime(timezone=True), default=utc_now, nullable=False)


class CareerApplication(Base):
    __tablename__ = "career_applications"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(120), nullable=False)
    email = Column(String(255), nullable=False, index=True)
    phone = Column(String(40), nullable=False)
    role = Column(String(160), nullable=False)
    portfolio_url = Column(String(500), nullable=True)
    cover_note = Column(Text, nullable=True)
    resume_filename = Column(String(255), nullable=False)
    resume_path = Column(String(500), nullable=False)
    created_at = Column(DateTime(timezone=True), default=utc_now, nullable=False)


class Feedback(Base):
    __tablename__ = "feedback"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(120), nullable=False)
    email = Column(String(255), nullable=False)
    rating = Column(Integer, nullable=False)
    service_used = Column(String(180), nullable=True)
    comments = Column(Text, nullable=False)
    created_at = Column(DateTime(timezone=True), default=utc_now, nullable=False)

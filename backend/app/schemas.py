from datetime import datetime
from typing import Literal, Optional, List
from pydantic import BaseModel, EmailStr, Field, field_validator


class InquiryCreate(BaseModel):
    inquiry_type: Literal["contact", "service"] = "contact"
    name: str = Field(..., min_length=2, max_length=120)
    email: EmailStr
    phone: str = Field(..., min_length=7, max_length=40)
    service: str = Field(..., min_length=2, max_length=180)
    message: str = Field(..., min_length=10, max_length=3000)

    @field_validator("phone")
    @classmethod
    def validate_phone_digits(cls, v: str) -> str:
        digits = "".join(ch for ch in v if ch.isdigit())
        if len(digits) < 10:
            raise ValueError("Phone number must contain at least 10 digits.")
        return v.strip()


class InquiryOut(BaseModel):
    id: int
    inquiry_type: str
    name: str
    email: str
    phone: str
    service: str
    message: str
    status: str
    created_at: datetime

    model_config = {"from_attributes": True}


class InquiryStatusUpdate(BaseModel):
    status: Literal["new", "in_review", "contacted", "closed"]


class InquiryListResponse(BaseModel):
    items: List[InquiryOut]
    total: int


class FeedbackCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    email: EmailStr
    rating: int = Field(..., ge=1, le=5)
    service_used: Optional[str] = Field(default=None, max_length=180)
    comments: str = Field(..., min_length=10, max_length=2000)


class FeedbackOut(BaseModel):
    id: int
    name: str
    email: str
    rating: int
    service_used: Optional[str]
    comments: str
    created_at: datetime

    model_config = {"from_attributes": True}


class CareerApplicationOut(BaseModel):
    id: int
    name: str
    email: str
    phone: str
    role: str
    portfolio_url: Optional[str]
    resume_filename: str
    created_at: datetime

    model_config = {"from_attributes": True}

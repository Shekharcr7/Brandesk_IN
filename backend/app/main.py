import uuid
from pathlib import Path
from typing import Optional
from fastapi import FastAPI, Depends, HTTPException, Header, UploadFile, File, Form, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from .config import (
    DEMO_MODE,
    ADMIN_API_KEY,
    CORS_ORIGINS,
    UPLOAD_DIR,
    MAX_RESUME_BYTES,
    ALLOWED_RESUME_EXTENSIONS,
)
from .database import Base, engine, get_db
from .models import Inquiry, CareerApplication, Feedback
from .schemas import (
    InquiryCreate,
    InquiryOut,
    InquiryStatusUpdate,
    InquiryListResponse,
    FeedbackCreate,
    FeedbackOut,
    CareerApplicationOut,
)
from .notifications import NotificationService

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Brandesk API",
    version="1.0.0",
    description="Backend API for Brandesk — One Stop for Branding.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def verify_admin(x_admin_key: Optional[str] = Header(default=None)):
    if not x_admin_key or x_admin_key != ADMIN_API_KEY:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing X-Admin-Key header.",
        )


def ensure_submissions_enabled():
    if DEMO_MODE:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="This is a demonstration website. Form submissions are currently disabled.",
        )


@app.get("/api/health")
def health_check():
    return {"status": "ok", "service": "brandesk-demo-api", "demo_mode": DEMO_MODE}


@app.post("/api/inquiries", response_model=InquiryOut, status_code=status.HTTP_201_CREATED)
def create_inquiry(payload: InquiryCreate, db: Session = Depends(get_db)):
    ensure_submissions_enabled()
    inquiry = Inquiry(
        inquiry_type=payload.inquiry_type,
        name=payload.name.strip(),
        email=str(payload.email).lower(),
        phone=payload.phone.strip(),
        service=payload.service.strip(),
        message=payload.message.strip(),
    )
    db.add(inquiry)
    db.commit()
    db.refresh(inquiry)
    NotificationService.notify_new_inquiry(inquiry)
    return inquiry


@app.post("/api/feedback", response_model=FeedbackOut, status_code=status.HTTP_201_CREATED)
def create_feedback(payload: FeedbackCreate, db: Session = Depends(get_db)):
    ensure_submissions_enabled()
    fb = Feedback(
        name=payload.name.strip(),
        email=str(payload.email).lower(),
        rating=payload.rating,
        service_used=payload.service_used.strip() if payload.service_used else None,
        comments=payload.comments.strip(),
    )
    db.add(fb)
    db.commit()
    db.refresh(fb)
    return fb


@app.post(
    "/api/careers/apply",
    response_model=CareerApplicationOut,
    status_code=status.HTTP_201_CREATED,
)
async def apply_career(
    name: str = Form(..., min_length=2, max_length=120),
    email: str = Form(...),
    phone: str = Form(..., min_length=7, max_length=40),
    role: str = Form(..., min_length=2, max_length=160),
    portfolio_url: Optional[str] = Form(default=None),
    cover_note: Optional[str] = Form(default=None),
    resume: UploadFile = File(...),
    db: Session = Depends(get_db),
):
    ensure_submissions_enabled()
    if "@" not in email or "." not in email.split("@")[-1]:
        raise HTTPException(status_code=422, detail="Invalid email address.")
    if sum(c.isdigit() for c in phone) < 10:
        raise HTTPException(status_code=422, detail="Phone number must have at least 10 digits.")

    original_name = Path(resume.filename or "resume.pdf").name
    ext = Path(original_name).suffix.lower()
    if ext not in ALLOWED_RESUME_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail="Unsupported file type. Allowed formats: PDF, DOC, DOCX.",
        )

    content = await resume.read()
    if len(content) == 0:
        raise HTTPException(status_code=400, detail="Uploaded resume file is empty.")
    if len(content) > MAX_RESUME_BYTES:
        raise HTTPException(
            status_code=400,
            detail="Resume file exceeds the 5 MB size limit.",
        )

    safe_name = f"{uuid.uuid4().hex}{ext}"
    dest_path = UPLOAD_DIR / safe_name
    dest_path.write_bytes(content)

    application = CareerApplication(
        name=name.strip(),
        email=email.strip().lower(),
        phone=phone.strip(),
        role=role.strip(),
        portfolio_url=portfolio_url.strip() if portfolio_url else None,
        cover_note=cover_note.strip() if cover_note else None,
        resume_filename=original_name,
        resume_path=str(dest_path),
    )
    db.add(application)
    db.commit()
    db.refresh(application)
    return application


@app.get(
    "/api/admin/inquiries",
    response_model=InquiryListResponse,
    dependencies=[Depends(verify_admin)],
)
def list_inquiries(db: Session = Depends(get_db)):
    items = db.query(Inquiry).order_by(Inquiry.created_at.desc()).all()
    return {"items": items, "total": len(items)}


@app.patch(
    "/api/admin/inquiries/{inquiry_id}",
    response_model=InquiryOut,
    dependencies=[Depends(verify_admin)],
)
def update_inquiry_status(
    inquiry_id: int,
    payload: InquiryStatusUpdate,
    db: Session = Depends(get_db),
):
    inquiry = db.query(Inquiry).filter(Inquiry.id == inquiry_id).first()
    if not inquiry:
        raise HTTPException(status_code=404, detail="Inquiry not found.")
    inquiry.status = payload.status
    db.commit()
    db.refresh(inquiry)
    return inquiry

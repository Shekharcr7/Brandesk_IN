# Brandesk — Website Modernization & Full-Stack Application

Modernized website and backend API for **Brandesk** (*One Stop for Branding*).

## Architecture
- **Frontend (`frontend/`):** React 19, Vite, Tailwind CSS v4, Framer Motion, Lucide React, React Router.
- **Backend (`backend/`):** Python, FastAPI, SQLAlchemy, Pydantic, PostgreSQL (`psycopg`).

## Verified Business Information
- **Phone / WhatsApp:** `+91 99858 86393`
- **Email:** `mail@brandesk.in`
- **Offices:**
  - **Visakhapatnam (HQ):** AVR Enclave, Ground Floor, opp. Rajamundry Silks, Dondaparthy, Visakhapatnam, Andhra Pradesh – 530017
  - **Hyderabad:** 1st Floor, Spacion Towers, next to The Westin Hotel Road, Vittal Rao Nagar, HITEC City, Hyderabad, Telangana – 500081
  - **Vijayawada:** 4th Floor, Matha Tower, Above Axis Bank Branch, Gurunanak Nagar, Benz Circle, Vijayawada, Andhra Pradesh – 520008

## Setup & Running Locally

### 1. Backend (FastAPI + PostgreSQL)
```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your PostgreSQL DATABASE_URL and ADMIN_API_KEY
uvicorn app.main:app --reload --port 8000
```

> **Note on PostgreSQL vs. Local Dev:** `DATABASE_URL` defaults to PostgreSQL (`postgresql+psycopg://postgres:postgres@localhost:5432/brandesk`). If `ALLOW_SQLITE_FALLBACK=true` is set in `.env` and no local PostgreSQL instance is running, the backend logs a warning and falls back to `backend/brandesk_local.db` for local testing. Set `ALLOW_SQLITE_FALLBACK=false` in production.

### 2. Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
Vite proxies `/api` requests to `http://127.0.0.1:8000`.

### 3. Email & WhatsApp Integration Interfaces
`backend/app/notifications.py` provides `NotificationService` hooks for SMTP email and WhatsApp Business Cloud API. Populate `SMTP_HOST`, `SMTP_USER`, `SMTP_PASSWORD` or `WHATSAPP_API_URL`, `WHATSAPP_API_TOKEN` in `backend/.env` to enable live dispatch.

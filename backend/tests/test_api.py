from fastapi.testclient import TestClient
import app.main as main_module
import app.notifications as notifications_module
from app.config import ADMIN_API_KEY

client = TestClient(main_module.app)


def test_health():
    res = client.get("/api/health")
    assert res.status_code == 200
    assert res.json()["status"] == "ok"


def test_demo_mode_blocks_public_submissions(monkeypatch):
    monkeypatch.setattr(main_module, "DEMO_MODE", True)

    inq_res = client.post(
        "/api/inquiries",
        json={
            "inquiry_type": "contact",
            "name": "Demo Visitor",
            "email": "visitor@example.com",
            "phone": "+91 98765 43210",
            "service": "Branding & Design — Logo Design",
            "message": "Testing that demo mode blocks storage.",
        },
    )
    assert inq_res.status_code == 403

    fb_res = client.post(
        "/api/feedback",
        json={
            "name": "Demo Visitor",
            "email": "visitor@example.com",
            "rating": 5,
            "comments": "Testing that feedback submission is disabled.",
        },
    )
    assert fb_res.status_code == 403

    car_res = client.post(
        "/api/careers/apply",
        data={
            "name": "Demo Applicant",
            "email": "applicant@example.com",
            "phone": "9876543210",
            "role": "Designer",
        },
        files={"resume": ("resume.pdf", b"%PDF-1.4 test", "application/pdf")},
    )
    assert car_res.status_code == 403


def test_create_and_manage_inquiry_authorized(monkeypatch):
    monkeypatch.setattr(main_module, "DEMO_MODE", False)
    monkeypatch.setattr(notifications_module, "DEMO_MODE", True)

    payload = {
        "inquiry_type": "service",
        "name": "Test Client",
        "email": "client@example.com",
        "phone": "+91 98765 43210",
        "service": "Branding & Design — Logo Design",
        "message": "We need a complete brand identity and visiting card suite.",
    }
    res = client.post("/api/inquiries", json=payload)
    assert res.status_code == 201
    created = res.json()
    assert created["status"] == "new"
    inq_id = created["id"]

    # Unauthorized admin check
    unauth = client.get("/api/admin/inquiries")
    assert unauth.status_code == 401

    # Authorized admin list
    listed = client.get("/api/admin/inquiries", headers={"X-Admin-Key": ADMIN_API_KEY})
    assert listed.status_code == 200
    assert any(item["id"] == inq_id for item in listed.json()["items"])

    # Update status
    patched = client.patch(
        f"/api/admin/inquiries/{inq_id}",
        json={"status": "contacted"},
        headers={"X-Admin-Key": ADMIN_API_KEY},
    )
    assert patched.status_code == 200
    assert patched.json()["status"] == "contacted"


def test_feedback_submission_authorized(monkeypatch):
    monkeypatch.setattr(main_module, "DEMO_MODE", False)
    res = client.post(
        "/api/feedback",
        json={
            "name": "Happy Customer",
            "email": "happy@example.com",
            "rating": 5,
            "service_used": "Website Design & Development",
            "comments": "Great communication and timely delivery.",
        },
    )
    assert res.status_code == 201
    assert res.json()["rating"] == 5


def test_career_application_and_file_validation_authorized(monkeypatch):
    monkeypatch.setattr(main_module, "DEMO_MODE", False)
    bad_res = client.post(
        "/api/careers/apply",
        data={
            "name": "Applicant One",
            "email": "applicant@example.com",
            "phone": "9876543210",
            "role": "UI/UX Designer",
        },
        files={"resume": ("script.exe", b"binary", "application/octet-stream")},
    )
    assert bad_res.status_code == 400

    good_res = client.post(
        "/api/careers/apply",
        data={
            "name": "Applicant Two",
            "email": "applicant2@example.com",
            "phone": "9876543210",
            "role": "UI/UX Designer",
        },
        files={"resume": ("resume.pdf", b"%PDF-1.4 test content", "application/pdf")},
    )
    assert good_res.status_code == 201
    assert good_res.json()["resume_filename"] == "resume.pdf"

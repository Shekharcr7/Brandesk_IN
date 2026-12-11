from fastapi.testclient import TestClient
from app.main import app
from app.config import ADMIN_API_KEY

client = TestClient(app)


def test_health():
    res = client.get("/api/health")
    assert res.status_code == 200
    assert res.json()["status"] == "ok"


def test_create_and_manage_inquiry():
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


def test_feedback_submission():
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


def test_career_application_and_file_validation():
    # Reject invalid extension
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

    # Accept valid PDF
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

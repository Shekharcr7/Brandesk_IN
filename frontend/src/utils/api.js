const API_BASE = (
  import.meta.env.VITE_API_URL ||
  import.meta.env.VITE_API_BASE_URL ||
  ''
).replace(/\/+$/, '');

async function handleResponse(res) {
  const contentType = res.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await res.json() : null;
  if (!res.ok) {
    const message =
      (data && (data.detail || data.message)) ||
      `Request failed with status ${res.status}`;
    throw new Error(typeof message === 'string' ? message : JSON.stringify(message));
  }
  return data;
}

export async function submitInquiry(payload) {
  const res = await fetch(`${API_BASE}/api/inquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

export async function submitCareerApplication(formData) {
  const res = await fetch(`${API_BASE}/api/careers/apply`, {
    method: 'POST',
    body: formData,
  });
  return handleResponse(res);
}

export async function submitFeedback(payload) {
  const res = await fetch(`${API_BASE}/api/feedback`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

export async function fetchAdminInquiries(adminKey) {
  const res = await fetch(`${API_BASE}/api/admin/inquiries`, {
    headers: { 'X-Admin-Key': adminKey },
  });
  return handleResponse(res);
}

export async function updateInquiryStatus(id, status, adminKey) {
  const res = await fetch(`${API_BASE}/api/admin/inquiries/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'X-Admin-Key': adminKey,
    },
    body: JSON.stringify({ status }),
  });
  return handleResponse(res);
}

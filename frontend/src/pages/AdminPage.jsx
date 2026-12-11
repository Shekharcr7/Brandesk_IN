import { useState } from 'react';
import { Lock, RefreshCw, AlertCircle } from 'lucide-react';
import SEO from '../components/SEO';
import { fetchAdminInquiries, updateInquiryStatus } from '../utils/api';

const STATUS_OPTIONS = ['new', 'in_review', 'contacted', 'closed'];

export default function AdminPage() {
  const [adminKey, setAdminKey] = useState('');
  const [inquiries, setInquiries] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadInquiries = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = await fetchAdminInquiries(adminKey);
      setInquiries(data.items || []);
      setLoaded(true);
    } catch (err) {
      setError(err.message || 'Authentication failed or server unreachable.');
      setLoaded(false);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, nextStatus) => {
    try {
      await updateInquiryStatus(id, nextStatus, adminKey);
      setInquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
      );
    } catch (err) {
      setError(err.message || 'Failed to update status.');
    }
  };

  return (
    <>
      <SEO title="Admin Inquiries" description="Manage Brandesk inquiries." />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#FF5A36]">
                Internal Portal
              </p>
              <h1 className="font-display text-3xl font-extrabold text-[#0F172A] mt-1">
                Inquiry Management
              </h1>
            </div>
          </div>

          <form
            onSubmit={loadInquiries}
            className="rounded-3xl bg-white border border-slate-200 p-6 mb-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <div className="flex items-center gap-2 text-slate-500">
              <Lock className="w-5 h-5 text-[#FF5A36]" />
              <label htmlFor="admin-key" className="text-sm font-medium text-[#0F172A]">
                Admin Key
              </label>
            </div>
            <input
              id="admin-key"
              type="password"
              value={adminKey}
              onChange={(e) => setAdminKey(e.target.value)}
              placeholder="Enter ADMIN_API_KEY configured in backend .env"
              className="flex-1 rounded-xl border border-slate-300 bg-[#FAF9F6] px-4 py-2.5 text-sm focus:border-[#FF5A36] focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !adminKey}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F172A] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#FF5A36] disabled:opacity-50 transition cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              {loaded ? 'Refresh' : 'Load Inquiries'}
            </button>
          </form>

          {error && (
            <div className="mb-6 flex items-center gap-2 rounded-2xl bg-red-50 border border-red-200 p-4 text-sm text-red-800">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          {loaded && (
            <div className="rounded-3xl bg-white border border-slate-200 overflow-hidden">
              {inquiries.length === 0 ? (
                <p className="p-8 text-center text-sm text-slate-500">
                  No inquiries recorded yet.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#FAF9F6] border-b border-slate-200 text-xs uppercase text-slate-500">
                      <tr>
                        <th className="px-5 py-3.5">Date</th>
                        <th className="px-5 py-3.5">Name / Contact</th>
                        <th className="px-5 py-3.5">Type &amp; Service</th>
                        <th className="px-5 py-3.5">Message</th>
                        <th className="px-5 py-3.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {inquiries.map((inq) => (
                        <tr key={inq.id} className="hover:bg-slate-50/60">
                          <td className="px-5 py-4 whitespace-nowrap text-xs text-slate-500">
                            {new Date(inq.created_at).toLocaleDateString()}
                          </td>
                          <td className="px-5 py-4">
                            <p className="font-semibold text-[#0F172A]">{inq.name}</p>
                            <p className="text-xs text-slate-500">{inq.email}</p>
                            <p className="text-xs text-slate-500">{inq.phone}</p>
                          </td>
                          <td className="px-5 py-4">
                            <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 mb-1">
                              {inq.inquiry_type}
                            </span>
                            <p className="text-xs text-slate-700">{inq.service}</p>
                          </td>
                          <td className="px-5 py-4 max-w-xs text-xs text-slate-600">
                            {inq.message}
                          </td>
                          <td className="px-5 py-4">
                            <select
                              value={inq.status}
                              onChange={(e) => handleStatusChange(inq.id, e.target.value)}
                              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium"
                            >
                              {STATUS_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

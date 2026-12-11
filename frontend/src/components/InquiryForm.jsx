import { useState } from 'react';
import { CheckCircle2, AlertCircle, Send, Loader2 } from 'lucide-react';
import { ALL_SERVICE_NAMES } from '../data/services';
import { submitInquiry } from '../utils/api';

export default function InquiryForm({
  defaultService = '',
  inquiryType = 'contact',
  title = 'Send an Inquiry',
  subtitle = 'Share your requirements and our team will reply with clear next steps.',
}) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: defaultService || '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverError, setServerError] = useState('');

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      next.phone = 'Please enter a 10-digit phone or WhatsApp number.';
    }
    if (!form.service) {
      next.service = 'Please pick the service you are interested in.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please add a short description of your requirement (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    setServerError('');
    try {
      await submitInquiry({
        ...form,
        inquiry_type: inquiryType,
      });
      setStatus('success');
      setForm({
        name: '',
        email: '',
        phone: '',
        service: defaultService || '',
        message: '',
      });
      setErrors({});
    } catch (err) {
      setStatus('error');
      setServerError(err.message || 'Unable to submit inquiry right now. Please try again.');
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
      {title && (
        <div className="mb-6">
          <h3 className="font-display text-2xl font-bold text-[#0F172A]">{title}</h3>
          {subtitle && <p className="mt-1.5 text-sm text-slate-600">{subtitle}</p>}
        </div>
      )}

      {status === 'success' && (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-emerald-900"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-sm">Inquiry received</p>
            <p className="text-sm text-emerald-800 mt-0.5">
              Thank you for contacting Brandesk. Our team will review your message and get back to you shortly.
            </p>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-xl bg-red-50 border border-red-200 p-4 text-red-900"
        >
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-sm">Could not send inquiry</p>
            <p className="text-sm text-red-800 mt-0.5">{serverError}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="inq-name" className="block text-sm font-medium text-slate-700 mb-1.5">
              Your Name *
            </label>
            <input
              id="inq-name"
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Full name"
              className="w-full rounded-xl border border-slate-300 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#006DB6] focus:bg-white focus:outline-none transition"
            />
            {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="inq-email" className="block text-sm font-medium text-slate-700 mb-1.5">
              Email Address *
            </label>
            <input
              id="inq-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@company.com"
              className="w-full rounded-xl border border-slate-300 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#006DB6] focus:bg-white focus:outline-none transition"
            />
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="inq-phone" className="block text-sm font-medium text-slate-700 mb-1.5">
              Phone / WhatsApp *
            </label>
            <input
              id="inq-phone"
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+91 98765 43210"
              className="w-full rounded-xl border border-slate-300 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#006DB6] focus:bg-white focus:outline-none transition"
            />
            {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
          </div>

          <div>
            <label htmlFor="inq-service" className="block text-sm font-medium text-slate-700 mb-1.5">
              Service Needed *
            </label>
            <select
              id="inq-service"
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              className="w-full rounded-xl border border-slate-300 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#006DB6] focus:bg-white focus:outline-none transition"
            >
              <option value="">Choose a service...</option>
              {ALL_SERVICE_NAMES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
              <option value="Multiple Services / Full Branding Package">
                Multiple Services / Full Branding Package
              </option>
            </select>
            {errors.service && <p className="mt-1 text-xs text-red-600">{errors.service}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="inq-message" className="block text-sm font-medium text-slate-700 mb-1.5">
            Project Brief *
          </label>
          <textarea
            id="inq-message"
            rows={4}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Tell us what you are looking to create, print, or build..."
            className="w-full rounded-xl border border-slate-300 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#006DB6] focus:bg-white focus:outline-none transition resize-y"
          />
          {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
        </div>

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#FF5A36] px-7 py-3 text-sm font-semibold text-white hover:bg-[#E64825] disabled:opacity-60 transition cursor-pointer"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Send Message
            </>
          )}
        </button>
      </form>
    </div>
  );
}

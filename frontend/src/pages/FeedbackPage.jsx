import { useState } from 'react';
import { Star, CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';
import SEO from '../components/SEO';
import { RevealSection } from '../components/MotionPrimitives';
import { submitFeedback } from '../utils/api';

export default function FeedbackPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    rating: 5,
    service_used: '',
    comments: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverError, setServerError] = useState('');

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.comments.trim() || form.comments.trim().length < 10) {
      next.comments = 'Please share at least 10 characters of feedback.';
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
      await submitFeedback(form);
      setStatus('success');
      setForm({ name: '', email: '', rating: 5, service_used: '', comments: '' });
      setErrors({});
    } catch (err) {
      setStatus('error');
      setServerError(err.message || 'Unable to submit feedback.');
    }
  };

  return (
    <>
      <SEO
        title="Feedback"
        description="Share your feedback and experience working with Brandesk."
      />

      <section className="pt-14 pb-20 sm:pt-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FF5A36]">
              Client Feedback
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#0F172A] mt-3">
              We Value Your Feedback
            </h1>
            <p className="mt-3 text-base text-slate-600">
              Help us continually improve our branding, print, digital, and
              technology services.
            </p>
          </RevealSection>

          <div className="rounded-3xl bg-white border border-slate-200 p-7 sm:p-9 shadow-sm">
            {status === 'success' && (
              <div
                role="status"
                className="mb-6 flex items-start gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-emerald-900"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">Thank you for your feedback!</p>
                  <p className="text-sm text-emerald-800 mt-0.5">
                    Your response has been recorded.
                  </p>
                </div>
              </div>
            )}

            {status === 'error' && (
              <div
                role="alert"
                className="mb-6 flex items-start gap-3 rounded-2xl bg-red-50 border border-red-200 p-4 text-red-900"
              >
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <p className="text-sm">{serverError}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="fb-name" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="fb-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-[#FAF9F6] px-4 py-2.5 text-sm focus:border-[#FF5A36] focus:bg-white focus:outline-none"
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="fb-email" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="fb-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-[#FAF9F6] px-4 py-2.5 text-sm focus:border-[#FF5A36] focus:bg-white focus:outline-none"
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                </div>
              </div>

              <div>
                <span className="block text-sm font-medium text-slate-700 mb-2">
                  Overall Experience Rating
                </span>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setForm({ ...form, rating: num })}
                      aria-label={`Rate ${num} out of 5`}
                      className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer transition"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          num <= form.rating
                            ? 'fill-[#FF5A36] text-[#FF5A36]'
                            : 'text-slate-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="fb-service" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Service Used (Optional)
                </label>
                <input
                  id="fb-service"
                  type="text"
                  placeholder="e.g., Logo Design, Website Development, SEO"
                  value={form.service_used}
                  onChange={(e) => setForm({ ...form, service_used: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 bg-[#FAF9F6] px-4 py-2.5 text-sm focus:border-[#FF5A36] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="fb-comments" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Your Comments *
                </label>
                <textarea
                  id="fb-comments"
                  rows={4}
                  value={form.comments}
                  onChange={(e) => setForm({ ...form, comments: e.target.value })}
                  placeholder="Share what worked well or how we can improve..."
                  className="w-full rounded-xl border border-slate-300 bg-[#FAF9F6] px-4 py-2.5 text-sm focus:border-[#FF5A36] focus:bg-white focus:outline-none"
                />
                {errors.comments && <p className="mt-1 text-xs text-red-600">{errors.comments}</p>}
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-7 py-3 text-sm font-semibold text-white hover:bg-[#E64825] disabled:opacity-60 transition cursor-pointer"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Submit Feedback
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

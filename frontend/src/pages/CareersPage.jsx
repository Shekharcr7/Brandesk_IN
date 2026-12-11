import { useState } from 'react';
import {
  Briefcase,
  Upload,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Mail,
  Phone,
  Info,
} from 'lucide-react';
import SEO from '../components/SEO';
import { RevealSection } from '../components/MotionPrimitives';
import { COMPANY } from '../data/company';
import { submitCareerApplication } from '../utils/api';

// Verified current openings list: kept empty when no live vacancies are confirmed.
const VERIFIED_OPENINGS = [];

export default function CareersPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'General Application / Future Openings',
    portfolio_url: '',
    cover_note: '',
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverError, setServerError] = useState('');

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Please enter a valid 10+ digit phone number.';
    }
    if (!resumeFile) {
      next.resume = 'Please attach your resume (PDF, DOC, or DOCX, max 5 MB).';
    } else if (resumeFile.size > 5 * 1024 * 1024) {
      next.resume = 'Resume file must be 5 MB or smaller.';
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
      const fd = new FormData();
      fd.append('name', form.name.trim());
      fd.append('email', form.email.trim());
      fd.append('phone', form.phone.trim());
      fd.append('role', form.role.trim());
      fd.append('portfolio_url', form.portfolio_url.trim());
      fd.append('cover_note', form.cover_note.trim());
      fd.append('resume', resumeFile);

      await submitCareerApplication(fd);
      setStatus('success');
      setForm({
        name: '',
        email: '',
        phone: '',
        role: 'General Application / Future Openings',
        portfolio_url: '',
        cover_note: '',
      });
      setResumeFile(null);
      setErrors({});
    } catch (err) {
      setStatus('error');
      setServerError(err.message || 'Unable to submit your application right now.');
    }
  };

  return (
    <>
      <SEO
        title="Careers"
        description="Careers at Brandesk. Learn how our design, marketing, and engineering teams work, check current openings, and submit your resume."
      />

      <section className="pt-12 pb-12 sm:pt-20 sm:pb-14 border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF5A36]">
              Careers
            </p>
            <h1 className="heading-hero font-display font-bold text-[#0F172A] mt-3">
              Work Across Design, Print, Marketing &amp; Code.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Because Brandesk handles branding, print, web, and software in one
              studio, people here learn how every stage of a project fits together.
            </p>
          </RevealSection>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Culture & Openings */}
          <div className="lg:col-span-5 space-y-8">
            <div className="border-t border-slate-200 pt-6">
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                How Our Team Works
              </h2>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                We value practical craft, honest communication with clients, and
                steady collaboration between designers, video editors, digital
                marketers, and developers.
              </p>
            </div>

            <div className="border-t border-slate-200 pt-6">
              <div className="flex items-center gap-2 mb-3">
                <Briefcase className="w-4 h-4 text-[#006DB6]" />
                <h2 className="font-display text-xl font-bold text-[#0F172A]">
                  Current Openings
                </h2>
              </div>

              {VERIFIED_OPENINGS.length === 0 ? (
                <div className="rounded-2xl bg-white border border-slate-200 p-5 flex items-start gap-3">
                  <Info className="w-5 h-5 text-[#006DB6] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm text-[#0F172A]">
                      No open positions listed right now
                    </p>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                      We do not have active vacancies posted at the moment. If
                      you work in graphic design, video editing, SEO/SMO, or
                      web/app development, feel free to share your resume for
                      upcoming openings.
                    </p>
                  </div>
                </div>
              ) : null}
            </div>

            <div className="rounded-2xl bg-[#0F172A] text-white p-6 space-y-2.5">
              <h3 className="font-display font-bold text-base">Questions About Hiring?</h3>
              <a
                href={COMPANY.emailHref}
                className="flex items-center gap-2.5 text-sm text-slate-200 hover:text-[#FF5A36]"
              >
                <Mail className="w-4 h-4 text-[#FF5A36]" />
                {COMPANY.email}
              </a>
              <a
                href={COMPANY.phoneHref}
                className="flex items-center gap-2.5 text-sm text-slate-200 hover:text-[#FF5A36]"
              >
                <Phone className="w-4 h-4 text-[#FF5A36]" />
                {COMPANY.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Application Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white border border-slate-200 p-7 sm:p-9 shadow-xs">
              <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                Share Your Resume
              </h2>
              <p className="text-sm text-slate-600 mt-1.5 mb-6">
                Accepted formats: PDF, DOC, or DOCX (up to 5 MB). Fields marked * are required.
              </p>

              {status === 'success' && (
                <div
                  role="status"
                  className="mb-6 flex items-start gap-3 rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-emerald-900"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">Application received</p>
                    <p className="text-sm text-emerald-800 mt-0.5">
                      Thank you for sharing your details with Brandesk. We keep
                      resumes on file for upcoming roles.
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
                    <p className="font-semibold text-sm">Submission failed</p>
                    <p className="text-sm text-red-800 mt-0.5">{serverError}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="car-name" className="block text-sm font-medium text-slate-700 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="car-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 bg-[#FAF9F6] px-4 py-2.5 text-sm focus:border-[#006DB6] focus:bg-white focus:outline-none"
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="car-email" className="block text-sm font-medium text-slate-700 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="car-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 bg-[#FAF9F6] px-4 py-2.5 text-sm focus:border-[#006DB6] focus:bg-white focus:outline-none"
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="car-phone" className="block text-sm font-medium text-slate-700 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      id="car-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 bg-[#FAF9F6] px-4 py-2.5 text-sm focus:border-[#006DB6] focus:bg-white focus:outline-none"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="car-role" className="block text-sm font-medium text-slate-700 mb-1.5">
                      Discipline / Role
                    </label>
                    <input
                      id="car-role"
                      type="text"
                      value={form.role}
                      onChange={(e) => setForm({ ...form, role: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 bg-[#FAF9F6] px-4 py-2.5 text-sm focus:border-[#006DB6] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="car-portfolio" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Portfolio or LinkedIn URL (Optional)
                  </label>
                  <input
                    id="car-portfolio"
                    type="url"
                    placeholder="https://..."
                    value={form.portfolio_url}
                    onChange={(e) => setForm({ ...form, portfolio_url: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-[#FAF9F6] px-4 py-2.5 text-sm focus:border-[#006DB6] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="car-resume" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Resume File (PDF, DOC, DOCX — max 5 MB) *
                  </label>
                  <label
                    htmlFor="car-resume"
                    className="flex items-center justify-center gap-3 rounded-xl border-2 border-dashed border-slate-300 bg-[#FAF9F6] px-4 py-5 text-sm text-slate-600 hover:border-[#006DB6] cursor-pointer transition"
                  >
                    <Upload className="w-5 h-5 text-[#006DB6]" />
                    <span className="truncate">
                      {resumeFile ? resumeFile.name : 'Choose your resume file'}
                    </span>
                  </label>
                  <input
                    id="car-resume"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                    className="sr-only"
                  />
                  {errors.resume && <p className="mt-1 text-xs text-red-600">{errors.resume}</p>}
                </div>

                <div>
                  <label htmlFor="car-note" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Short Note (Optional)
                  </label>
                  <textarea
                    id="car-note"
                    rows={3}
                    value={form.cover_note}
                    onChange={(e) => setForm({ ...form, cover_note: e.target.value })}
                    placeholder="Briefly describe the tools you use or projects you have worked on..."
                    className="w-full rounded-xl border border-slate-300 bg-[#FAF9F6] px-4 py-2.5 text-sm focus:border-[#006DB6] focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF5A36] px-7 py-3 text-sm font-semibold text-white hover:bg-[#E64825] disabled:opacity-60 transition cursor-pointer"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    'Submit Application'
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

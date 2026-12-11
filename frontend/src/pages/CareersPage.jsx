import {
  Briefcase,
  Upload,
  Mail,
  Phone,
  Info,
} from 'lucide-react';
import SEO from '../components/SEO';
import { RevealSection } from '../components/MotionPrimitives';
import { COMPANY } from '../data/company';

// Verified current openings list: no vacancies advertised in this independent portfolio demo.
const VERIFIED_OPENINGS = [];

export default function CareersPage() {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <>
      <SEO
        title="Careers Demo"
        description="Careers page concept in the independent Brandesk Website Redesign portfolio project."
      />

      <section className="pt-12 pb-12 sm:pt-20 sm:pb-14 border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF5A36]">
              Careers (Demo Showcase)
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
                      No open positions listed
                    </p>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                      This independent redesign demo does not advertise job
                      vacancies or accept applications on behalf of Brandesk.
                    </p>
                  </div>
                </div>
              ) : null}
            </div>

            <div className="rounded-2xl bg-[#0F172A] text-white p-6 space-y-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#F59E0B]">
                {COMPANY.referenceLabel}
              </p>
              <h3 className="font-display font-bold text-base">
                Original Brandesk Contact (Reference)
              </h3>
              <div className="flex items-center gap-2.5 text-sm text-slate-200">
                <Mail className="w-4 h-4 text-[#FF5A36]" />
                <span>{COMPANY.email}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-slate-200">
                <Phone className="w-4 h-4 text-[#FF5A36]" />
                <span>{COMPANY.phoneDisplay}</span>
              </div>
            </div>
          </div>

          {/* Application Form — Demo Disabled */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white border border-slate-200 p-7 sm:p-9 shadow-xs">
              <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                Job Application Layout (Demo)
              </h2>
              <p className="text-sm text-slate-600 mt-1.5 mb-5">
                UI layout preview for job applications and resume uploads.
              </p>

              <div
                role="note"
                className="mb-6 flex items-start gap-3 rounded-xl bg-slate-50 border border-slate-200 p-4 text-slate-700"
              >
                <Info className="w-5 h-5 text-[#006DB6] shrink-0 mt-0.5" />
                <p className="text-sm leading-relaxed">
                  This is a demonstration website. Job applications and resume
                  uploads are currently disabled.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="car-name" className="block text-sm font-medium text-slate-700 mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="car-name"
                      type="text"
                      disabled
                      placeholder="Disabled in portfolio demo"
                      className="w-full rounded-xl border border-slate-200 bg-slate-100/70 px-4 py-2.5 text-sm text-slate-500 cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label htmlFor="car-email" className="block text-sm font-medium text-slate-700 mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="car-email"
                      type="email"
                      disabled
                      placeholder="Disabled in portfolio demo"
                      className="w-full rounded-xl border border-slate-200 bg-slate-100/70 px-4 py-2.5 text-sm text-slate-500 cursor-not-allowed"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="car-phone" className="block text-sm font-medium text-slate-700 mb-1.5">
                      Phone Number
                    </label>
                    <input
                      id="car-phone"
                      type="tel"
                      disabled
                      placeholder="Disabled in portfolio demo"
                      className="w-full rounded-xl border border-slate-200 bg-slate-100/70 px-4 py-2.5 text-sm text-slate-500 cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label htmlFor="car-role" className="block text-sm font-medium text-slate-700 mb-1.5">
                      Discipline / Role
                    </label>
                    <input
                      id="car-role"
                      type="text"
                      disabled
                      defaultValue="General Application (Demo)"
                      className="w-full rounded-xl border border-slate-200 bg-slate-100/70 px-4 py-2.5 text-sm text-slate-500 cursor-not-allowed"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="car-portfolio" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Portfolio or LinkedIn URL
                  </label>
                  <input
                    id="car-portfolio"
                    type="url"
                    disabled
                    placeholder="Disabled in portfolio demo"
                    className="w-full rounded-xl border border-slate-200 bg-slate-100/70 px-4 py-2.5 text-sm text-slate-500 cursor-not-allowed"
                  />
                </div>

                <div>
                  <label htmlFor="car-resume" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Resume Upload (Disabled in Demo)
                  </label>
                  <div className="flex items-center justify-center gap-3 rounded-xl border-2 border-dashed border-slate-200 bg-slate-100/70 px-4 py-5 text-sm text-slate-500 cursor-not-allowed">
                    <Upload className="w-5 h-5 text-slate-400" />
                    <span>Resume uploads are disabled in this demonstration</span>
                  </div>
                  <input
                    id="car-resume"
                    type="file"
                    disabled
                    className="sr-only"
                  />
                </div>

                <div>
                  <label htmlFor="car-note" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Short Note
                  </label>
                  <textarea
                    id="car-note"
                    rows={3}
                    disabled
                    placeholder="Applications are not accepted on this independent demo site."
                    className="w-full rounded-xl border border-slate-200 bg-slate-100/70 px-4 py-2.5 text-sm text-slate-500 cursor-not-allowed resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled
                  aria-disabled="true"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-300 px-7 py-3 text-sm font-semibold text-slate-600 cursor-not-allowed"
                >
                  Applications Disabled (Demo)
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

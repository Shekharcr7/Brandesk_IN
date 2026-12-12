import { Briefcase, Upload, Mail, Phone, Info } from 'lucide-react';
import SEO from '../components/SEO';
import { RevealSection } from '../components/MotionPrimitives';
import { COMPANY } from '../data/company';

// No vacancies advertised in this independent portfolio demonstration.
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

      <section className="pt-12 pb-10 sm:pt-20 sm:pb-12 border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF5A36]">
              Careers Demo
            </p>
            <h1 className="heading-hero font-display font-bold text-[#0F172A] mt-3">
              Design, Print &amp; Code Under One Roof.
            </h1>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              This page previews the studio culture and application layout. Submissions are disabled.
            </p>
          </RevealSection>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-8">
            <div className="border-t border-slate-200 pt-5">
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                Studio Culture
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Designers, video editors, marketers, and developers collaborate from initial brief to final delivery.
              </p>
            </div>

            <div className="border-t border-slate-200 pt-5">
              <div className="flex items-center gap-2 mb-3">
                <Briefcase className="w-4 h-4 text-[#006DB6]" />
                <h2 className="font-display text-xl font-bold text-[#0F172A]">
                  Open Positions
                </h2>
              </div>

              {VERIFIED_OPENINGS.length === 0 ? (
                <div className="rounded-xl bg-white border border-slate-200 p-4 flex items-start gap-3">
                  <Info className="w-4 h-4 text-[#006DB6] shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-600 leading-relaxed">
                    No open positions are listed. This independent portfolio demo does not accept applications on behalf of Brandesk.
                  </p>
                </div>
              ) : null}
            </div>

            <div className="rounded-2xl bg-[#0F172A] text-white p-6 space-y-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#F59E0B]">
                {COMPANY.referenceLabel}
              </p>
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

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white border border-slate-200 p-7 sm:p-9">
              <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                Application Layout (Demo)
              </h2>

              <div
                role="note"
                className="my-5 flex items-start gap-3 rounded-xl bg-slate-50 border border-slate-200 p-4 text-slate-700"
              >
                <Info className="w-5 h-5 text-[#006DB6] shrink-0 mt-0.5" />
                <p className="text-sm leading-relaxed">
                  This is a demonstration website. Job applications and resume uploads are currently disabled.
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
                      placeholder="Disabled in demo"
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
                      placeholder="Disabled in demo"
                      className="w-full rounded-xl border border-slate-200 bg-slate-100/70 px-4 py-2.5 text-sm text-slate-500 cursor-not-allowed"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="car-resume" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Resume Upload
                  </label>
                  <div className="flex items-center justify-center gap-3 rounded-xl border-2 border-dashed border-slate-200 bg-slate-100/70 px-4 py-5 text-sm text-slate-500 cursor-not-allowed">
                    <Upload className="w-5 h-5 text-slate-400" />
                    <span>Resume uploads are disabled in this demonstration</span>
                  </div>
                  <input id="car-resume" type="file" disabled className="sr-only" />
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

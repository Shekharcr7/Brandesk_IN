import SEO from '../components/SEO';
import { DEMO_DISCLAIMER } from '../data/company';

export default function TermsPage() {
  return (
    <>
      <SEO
        title="Terms & Conditions (Demo)"
        description="Terms notice for this independent Brandesk Website Redesign Concept portfolio project."
      />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#FF5A36]">
            Demo Notice
          </p>
          <h1 className="font-display text-4xl font-extrabold text-[#0F172A] mt-2">
            Terms &amp; Conditions
          </h1>
          <div className="mt-8 space-y-6 text-slate-700 leading-relaxed text-sm sm:text-base bg-white rounded-3xl border border-slate-200 p-7 sm:p-10">
            <p className="font-medium text-[#0F172A]">{DEMO_DISCLAIMER}</p>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F172A] mb-2">
                1. Demonstration Purpose Only
              </h2>
              <p>
                This website is an independent UI/UX and full-stack engineering showcase. It does not represent official commercial offers, pricing, service contracts, or employment listings from Brandesk.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F172A] mb-2">
                2. Brand &amp; Trademark Ownership
              </h2>
              <p>
                The Brandesk name, logo, and publicly referenced office details remain the property of their respective owner. All custom layout, UI components, and showcase mockups were created independently for portfolio demonstration.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F172A] mb-2">
                3. Disabled Interactive Submissions
              </h2>
              <p>
                Inquiry, feedback, WhatsApp, and career submission actions are intentionally disabled so no visitor data is captured or routed to the company.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

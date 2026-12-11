import SEO from '../components/SEO';
import { DEMO_DISCLAIMER } from '../data/company';

export default function PrivacyPolicyPage() {
  return (
    <>
      <SEO
        title="Privacy Policy (Demo)"
        description="Privacy notice for this independent Brandesk Website Redesign Concept portfolio demonstration."
      />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#FF5A36]">
            Demo Notice
          </p>
          <h1 className="font-display text-4xl font-extrabold text-[#0F172A] mt-2">
            Privacy Policy
          </h1>
          <div className="mt-8 space-y-6 text-slate-700 leading-relaxed text-sm sm:text-base bg-white rounded-3xl border border-slate-200 p-7 sm:p-10">
            <p className="font-medium text-[#0F172A]">{DEMO_DISCLAIMER}</p>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F172A] mb-2">
                1. No Personal Data Collection in Demo Mode
              </h2>
              <p>
                Contact, service inquiry, feedback, and career application forms on this demonstration site are disabled. No personal information, messages, or resume files are collected, stored, or forwarded to Brandesk.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F172A] mb-2">
                2. Reference Company Information
              </h2>
              <p>
                Publicly listed contact details and office addresses shown on this site belong to Brandesk and are included solely for design authenticity in this portfolio demonstration.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F172A] mb-2">
                3. Third-Party Map Embeds
              </h2>
              <p>
                Embedded Google Maps previews on the Contact page load directly from Google and are subject to Google&apos;s standard privacy terms.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

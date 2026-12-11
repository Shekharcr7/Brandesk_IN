import SEO from '../components/SEO';
import { COMPANY } from '../data/company';

export default function TermsPage() {
  return (
    <>
      <SEO
        title="Terms & Conditions"
        description="Terms and Conditions governing the use of the Brandesk website and professional services."
      />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#FF5A36]">
            Legal
          </p>
          <h1 className="font-display text-4xl font-extrabold text-[#0F172A] mt-2">
            Terms &amp; Conditions
          </h1>
          <div className="mt-8 space-y-6 text-slate-700 leading-relaxed text-sm sm:text-base bg-white rounded-3xl border border-slate-200 p-7 sm:p-10">
            <p>
              By accessing and using the Brandesk website, you agree to comply with the following terms and conditions.
            </p>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F172A] mb-2">
                1. Intellectual Property
              </h2>
              <p>
                All brand marks, copy, layouts, and visual materials published on this website belong to Brandesk unless otherwise stated. Unauthorized reproduction or redistribution is prohibited.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F172A] mb-2">
                2. Project Scopes &amp; Estimates
              </h2>
              <p>
                Service descriptions on this site are informational. Final deliverables, pricing, timelines, and payment schedules are governed by written project proposals approved by both Brandesk and the client.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F172A] mb-2">
                3. Limitation of Liability
              </h2>
              <p>
                While we strive to keep website information accurate and up to date, Brandesk is not liable for indirect damages arising from website availability or third-party links.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F172A] mb-2">
                4. Contact
              </h2>
              <p>
                Questions regarding these terms may be directed to{' '}
                <a href={COMPANY.emailHref} className="text-[#FF5A36] underline">
                  {COMPANY.email}
                </a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

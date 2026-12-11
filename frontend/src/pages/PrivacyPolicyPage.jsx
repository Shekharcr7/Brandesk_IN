import SEO from '../components/SEO';
import { COMPANY } from '../data/company';

export default function PrivacyPolicyPage() {
  return (
    <>
      <SEO
        title="Privacy Policy"
        description="Privacy Policy for Brandesk — how we collect, use, and protect your inquiry and personal information."
      />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#FF5A36]">
            Legal
          </p>
          <h1 className="font-display text-4xl font-extrabold text-[#0F172A] mt-2">
            Privacy Policy
          </h1>
          <div className="mt-8 space-y-6 text-slate-700 leading-relaxed text-sm sm:text-base bg-white rounded-3xl border border-slate-200 p-7 sm:p-10">
            <p>
              Brandesk (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) respects your privacy and is committed to protecting the personal information you share through our website.
            </p>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F172A] mb-2">
                1. Information We Collect
              </h2>
              <p>
                When you submit a contact inquiry, service quote request, feedback form, or career application, we collect details such as your name, email address, phone number, selected service, project message, and uploaded resume files.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F172A] mb-2">
                2. How We Use Information
              </h2>
              <p>
                We use submitted information strictly to respond to your project inquiries, evaluate career applications, improve our services, and communicate with you regarding requested proposals. We do not sell your personal data to third parties.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F172A] mb-2">
                3. Cookies &amp; Analytics
              </h2>
              <p>
                Standard browser cookies or essential session data may be used to ensure reliable site navigation and performance.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F172A] mb-2">
                4. Contact Us
              </h2>
              <p>
                For privacy questions or data removal requests, email us at{' '}
                <a href={COMPANY.emailHref} className="text-[#FF5A36] underline">
                  {COMPANY.email}
                </a>{' '}
                or call {COMPANY.phoneDisplay}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

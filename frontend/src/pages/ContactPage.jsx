import { useState } from 'react';
import { Phone, Mail, MapPin, ArrowUpRight, Info } from 'lucide-react';
import SEO from '../components/SEO';
import InquiryForm from '../components/InquiryForm';
import DemoWhatsAppButton from '../components/DemoWhatsAppButton';
import { RevealSection } from '../components/MotionPrimitives';
import { COMPANY, OFFICES, DEMO_DISCLAIMER } from '../data/company';

export default function ContactPage() {
  const [selectedOfficeId, setSelectedOfficeId] = useState(OFFICES[0].id);
  const activeOffice = OFFICES.find((o) => o.id === selectedOfficeId) || OFFICES[0];

  return (
    <>
      <SEO
        title="Contact Demo"
        description="Contact page layout demonstration for the Brandesk Website Redesign Concept."
      />

      <section className="pt-12 pb-12 sm:pt-20 sm:pb-14 border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF5A36]">
              Contact Page (Demo Showcase)
            </p>
            <h1 className="heading-hero font-display font-bold text-[#0F172A] mt-3">
              Tell Us What You Need Built or Printed.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              This page demonstrates the inquiry layout and regional office directory.
              Live form submissions and direct messaging are disabled for this portfolio concept.
            </p>
          </RevealSection>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Form */}
          <div className="lg:col-span-7">
            <InquiryForm
              inquiryType="contact"
              title="Project & Quote Inquiry (Demo)"
              subtitle="Form layout preserved for design demonstration; submissions are disabled."
            />
          </div>

          {/* Reference Company Details & Offices */}
          <div className="lg:col-span-5 space-y-8">
            <div className="rounded-2xl bg-[#0F172A] text-white p-7 space-y-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#F59E0B]">
                  {COMPANY.referenceLabel}
                </p>
                <h2 className="font-display text-xl font-bold mt-1">
                  Original Brandesk Contact Details
                </h2>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Displayed for reference authenticity only. This demo is not affiliated with Brandesk.
                </p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3 text-slate-200">
                  <Phone className="w-4 h-4 text-[#FF5A36]" />
                  <span>{COMPANY.phoneDisplay}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-200">
                  <Mail className="w-4 h-4 text-[#FF5A36]" />
                  <span>{COMPANY.email}</span>
                </div>
              </div>

              <DemoWhatsAppButton
                fullWidth
                label="WhatsApp Action (Demo Only)"
                className="bg-emerald-600/90 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-600"
              />
            </div>

            <div className="rounded-xl bg-white border border-slate-200 p-4 flex items-start gap-3 text-xs text-slate-600 leading-relaxed">
              <Info className="w-4 h-4 text-[#006DB6] shrink-0 mt-0.5" />
              <p>{DEMO_DISCLAIMER}</p>
            </div>

            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {OFFICES.map((office) => (
                <div key={office.id} className="py-5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#006DB6]">
                      <MapPin className="w-3.5 h-3.5" />
                      {office.label} (Reference)
                    </span>
                    <a
                      href={office.mapsQuery}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F172A] hover:text-[#006DB6]"
                    >
                      Google Maps <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0F172A] mt-1">
                    {office.city}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    {office.address}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Office Map Switcher */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                Reference Office Locations Map
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Select a city to view the referenced Brandesk office location on Google Maps.
              </p>
            </div>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select office map">
              {OFFICES.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  role="tab"
                  aria-selected={o.id === activeOffice.id}
                  onClick={() => setSelectedOfficeId(o.id)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition cursor-pointer ${
                    o.id === activeOffice.id
                      ? 'bg-[#0F172A] text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-[#0F172A]'
                  }`}
                >
                  {o.city}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-xs">
            <div className="px-5 py-3.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-medium text-[#0F172A]">
                <span className="font-bold">{activeOffice.city}:</span>{' '}
                <span className="text-slate-600">{activeOffice.address}</span>
              </p>
              <a
                href={activeOffice.mapsQuery}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#006DB6] hover:underline shrink-0"
              >
                Open Full Map →
              </a>
            </div>
            <iframe
              key={activeOffice.id}
              title={`Brandesk ${activeOffice.city} Reference Office Map`}
              src={activeOffice.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-80 sm:h-96 border-0"
            />
          </div>
        </div>
      </section>
    </>
  );
}

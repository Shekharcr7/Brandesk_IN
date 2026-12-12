import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, User } from 'lucide-react';
import SEO from '../components/SEO';
import { RevealSection } from '../components/MotionPrimitives';
import {
  COMPANY,
  OFFICES,
  PROCESS_STEPS,
  WHY_CHOOSE_US,
  TEAM_PLACEHOLDERS,
  DEMO_DISCLAIMER,
} from '../data/company';

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About Concept"
        description="About section of the independent Brandesk Website Redesign Concept portfolio project."
      />

      {/* Intro */}
      <section className="pt-12 pb-16 sm:pt-20 sm:pb-20 border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <RevealSection className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF5A36]">
              About
            </p>
            <h1 className="heading-hero font-display font-bold text-[#0F172A] mt-3">
              One Stop for Branding, Print &amp; Digital.
            </h1>
          </RevealSection>
          <RevealSection delay={0.06} className="lg:col-span-6 lg:pt-7 space-y-4">
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              {COMPANY.summary} {COMPANY.philosophy}
            </p>
            <p className="text-xs text-slate-500 border-l-2 border-slate-300 pl-3 leading-relaxed">
              {DEMO_DISCLAIMER}
            </p>
          </RevealSection>
        </div>
      </section>

      {/* Studio Visual Band */}
      <section className="bg-white border-b border-slate-200/80 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 overflow-hidden rounded-xl">
            <img
              src="/images/branding-studio.jpg"
              alt="Minimalist stationery and print design showcase"
              loading="lazy"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
          <div className="md:col-span-5 space-y-8">
            <div className="border-t-2 border-[#0F172A] pt-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#006DB6]">
                Mission
              </p>
              <p className="mt-2 text-base text-slate-700 leading-relaxed">
                {COMPANY.mission.verified}
              </p>
              <p className="mt-2 text-xs text-slate-500">
                {COMPANY.mission.placeholderNote}
              </p>
            </div>
            <div className="border-t-2 border-[#FF5A36] pt-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5A36]">
                Vision
              </p>
              <p className="mt-2 text-base text-slate-700 leading-relaxed">
                {COMPANY.vision.verified}
              </p>
              <p className="mt-2 text-xs text-slate-500">
                {COMPANY.vision.placeholderNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Principles & Process */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {WHY_CHOOSE_US.map((v) => (
              <div key={v.title} className="border-t border-slate-300 pt-4">
                <h2 className="font-display font-semibold text-base text-[#0F172A]">
                  {v.title}
                </h2>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {v.description}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 border-t border-slate-200 pt-10">
            {PROCESS_STEPS.map((p) => (
              <div key={p.step} className="space-y-1.5">
                <span className="font-display text-xs font-bold text-[#006DB6]">
                  {p.step}
                </span>
                <h3 className="font-display text-lg font-bold text-[#0F172A]">
                  {p.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Placeholders */}
      <section className="py-16 bg-white border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF5A36]">
              Team
            </p>
            <h2 className="heading-section font-display font-bold text-[#0F172A] mt-2">
              Team Placeholders
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_PLACEHOLDERS.map((member) => (
              <div key={member.id} className="space-y-2.5 border-t border-slate-200 pt-5">
                <div className="h-12 w-12 rounded-full bg-[#FAF9F6] border border-slate-200 flex items-center justify-center text-slate-400">
                  <User className="w-5 h-5" />
                </div>
                <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-amber-700">
                  Editable Placeholder
                </span>
                <h3 className="font-display text-lg font-bold text-[#0F172A]">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold text-[#006DB6]">{member.role}</p>
                <p className="text-sm text-slate-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <h2 className="heading-section font-display font-bold text-[#0F172A]">
              Reference Office Locations
            </h2>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A] hover:text-[#006DB6]"
            >
              Contact Demo <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-slate-200 pt-8">
            {OFFICES.map((o) => (
              <div key={o.id} className="space-y-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#006DB6]">
                  <MapPin className="w-3.5 h-3.5" />
                  {o.label}
                </span>
                <h3 className="font-display text-xl font-bold text-[#0F172A]">
                  {o.city}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{o.address}</p>
                <a
                  href={o.mapsQuery}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-block pt-1 text-xs font-semibold text-[#0F172A] hover:text-[#006DB6]"
                >
                  Google Maps →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

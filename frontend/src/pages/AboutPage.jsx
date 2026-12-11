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

      {/* Editorial Intro */}
      <section className="pt-12 pb-16 sm:pt-20 sm:pb-20 border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <RevealSection className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF5A36]">
              About Brandesk (Reference Overview)
            </p>
            <h1 className="heading-hero font-display font-bold text-[#0F172A] mt-3">
              One Stop for Branding, Print &amp; Digital Engineering.
            </h1>
          </RevealSection>
          <RevealSection delay={0.08} className="lg:col-span-5 lg:pt-8 space-y-4">
            <p className="text-base text-slate-700 leading-relaxed">
              {COMPANY.summary}
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              {COMPANY.philosophy}
            </p>
            <p className="text-xs text-slate-500 border-l-2 border-slate-300 pl-3 leading-relaxed">
              {DEMO_DISCLAIMER}
            </p>
          </RevealSection>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          <RevealSection className="border-t-2 border-[#0F172A] pt-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#006DB6]">
              Mission
            </p>
            <h2 className="font-display text-2xl font-bold text-[#0F172A] mt-2">
              Practical Quality Within Real Timelines
            </h2>
            <p className="mt-3 text-base text-slate-700 leading-relaxed">
              {COMPANY.mission.verified}
            </p>
            <p className="mt-4 text-xs text-slate-500 italic">
              {COMPANY.mission.placeholderNote}
            </p>
          </RevealSection>

          <RevealSection delay={0.08} className="border-t-2 border-[#FF5A36] pt-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5A36]">
              Vision
            </p>
            <h2 className="font-display text-2xl font-bold text-[#0F172A] mt-2">
              Long-Term Partnerships Built on Trust
            </h2>
            <p className="mt-3 text-base text-slate-700 leading-relaxed">
              {COMPANY.vision.verified}
            </p>
            <p className="mt-4 text-xs text-slate-500 italic">
              {COMPANY.vision.placeholderNote}
            </p>
          </RevealSection>
        </div>
      </section>

      {/* Values & Process */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF5A36]">
              How We Work
            </p>
            <h2 className="heading-section font-display font-bold text-[#0F172A] mt-2">
              Values &amp; Working Process
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 divide-y divide-slate-200 border-y border-slate-200">
              {WHY_CHOOSE_US.map((v) => (
                <div key={v.title} className="py-5">
                  <h3 className="font-display font-semibold text-base text-[#0F172A]">
                    {v.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    {v.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {PROCESS_STEPS.map((p) => (
                <div
                  key={p.step}
                  className="rounded-2xl bg-white border border-slate-200 p-6"
                >
                  <span className="font-display text-sm font-bold text-[#006DB6]">
                    Step {p.step}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0F172A] mt-2">
                    {p.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {p.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Placeholders */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF5A36]">
              Team
            </p>
            <h2 className="heading-section font-display font-bold text-[#0F172A] mt-2">
              People Behind the Work
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Editable team placeholders—update with verified team member names, portraits, and roles when ready.
            </p>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-slate-200 pt-8">
            {TEAM_PLACEHOLDERS.map((member) => (
              <div key={member.id} className="space-y-3">
                <div className="h-14 w-14 rounded-full bg-[#FAF9F6] border border-slate-200 flex items-center justify-center text-slate-400">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-amber-700">
                    Editable Placeholder
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#006DB6]">
                    {member.role}
                  </p>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF5A36]">
                Reference Offices
              </p>
              <h2 className="heading-section font-display font-bold text-[#0F172A] mt-2">
                Where to Find Us
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A] hover:text-[#006DB6]"
            >
              View Contact Demo <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-slate-200 pt-8">
            {OFFICES.map((o) => (
              <div key={o.id} className="flex flex-col justify-between space-y-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#006DB6]">
                    <MapPin className="w-3.5 h-3.5" />
                    {o.label}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#0F172A] mt-1">
                    {o.city}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {o.address}
                  </p>
                </div>
                <a
                  href={o.mapsQuery}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline w-fit text-sm font-semibold text-[#0F172A] hover:text-[#006DB6]"
                >
                  Open in Google Maps →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import SEO from '../components/SEO';
import VisualMockup from '../components/VisualMockup';
import DemoWhatsAppButton from '../components/DemoWhatsAppButton';
import { RevealSection } from '../components/MotionPrimitives';
import {
  COMPANY,
  OFFICES,
  PROCESS_STEPS,
  WHY_CHOOSE_US,
} from '../data/company';
import { SERVICE_CATEGORIES } from '../data/services';
import { PORTFOLIO_ITEMS } from '../data/portfolio';

export default function HomePage() {
  const shouldReduce = useReducedMotion();
  const [activeDisciplineIndex, setActiveDisciplineIndex] = useState(0);
  const activeCat = SERVICE_CATEGORIES[activeDisciplineIndex];

  const heroMotion = (delay = 0) =>
    shouldReduce
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <>
      <SEO
        description="An independent website redesign concept exploring modern UI/UX, responsive web design, and digital experiences."
      />

      {/* HERO: High visual impact, minimal copy */}
      <section className="pt-8 pb-16 sm:pt-14 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <motion.p
                {...heroMotion(0)}
                className="text-xs font-semibold uppercase tracking-[0.18em] text-[#006DB6]"
              >
                {COMPANY.tagline}
              </motion.p>

              <motion.h1
                {...heroMotion(0.06)}
                className="heading-hero font-display font-bold text-[#0F172A]"
              >
                Brand Identity, Print &amp; Digital Craft.
              </motion.h1>

              <motion.p
                {...heroMotion(0.12)}
                className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-md"
              >
                Logos, signage, websites, apps, and video promos built by one studio across Visakhapatnam, Hyderabad, and Vijayawada.
              </motion.p>

              <motion.div
                {...heroMotion(0.18)}
                className="flex flex-wrap items-center gap-3.5 pt-1"
              >
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#FF5A36] transition-colors"
                >
                  Explore Services
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] hover:border-[#0F172A] transition-colors"
                >
                  View Work
                </Link>
              </motion.div>
            </div>

            {/* Large Editorial Showcase */}
            <motion.div {...heroMotion(0.12)} className="lg:col-span-7 space-y-3">
              <div className="overflow-hidden rounded-2xl bg-[#EDE8E0]">
                <VisualMockup
                  categorySlug={activeCat.slug}
                  className="aspect-[16/11]"
                  priority
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap gap-1.5">
                  {SERVICE_CATEGORIES.map((cat, idx) => (
                    <button
                      key={cat.slug}
                      type="button"
                      onClick={() => setActiveDisciplineIndex(idx)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                        idx === activeDisciplineIndex
                          ? 'bg-[#0F172A] text-white'
                          : 'text-slate-600 hover:bg-slate-200/70'
                      }`}
                    >
                      {cat.shortTitle}
                    </button>
                  ))}
                </div>

                <Link
                  to={`/services/${activeCat.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F172A] hover:text-[#FF5A36] transition-colors"
                >
                  {activeCat.title}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES: Visual Editorial Grid */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF5A36]">
                Disciplines
              </p>
              <h2 className="heading-section font-display font-bold text-[#0F172A] mt-2">
                What We Make
              </h2>
            </div>
            <Link
              to="/services"
              className="link-underline text-sm font-semibold text-[#0F172A] hover:text-[#006DB6] w-fit"
            >
              All 16 Services →
            </Link>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {SERVICE_CATEGORIES.map((cat, idx) => {
              const spanClass =
                idx < 2 ? 'md:col-span-6' : 'md:col-span-4';
              const ratioClass =
                idx < 2 ? 'aspect-[16/10]' : 'aspect-[4/3]';
              return (
                <RevealSection key={cat.slug} delay={idx * 0.04} className={spanClass}>
                  <Link
                    to={`/services/${cat.slug}`}
                    className="group block space-y-3.5"
                  >
                    <div className="overflow-hidden rounded-xl">
                      <VisualMockup
                        categorySlug={cat.slug}
                        className={ratioClass}
                        zoomOnHover
                      />
                    </div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F172A] group-hover:text-[#006DB6] transition-colors">
                          {cat.title}
                        </h3>
                        <p className="text-sm text-slate-600 mt-1">
                          {cat.services.map((s) => s.name).join(', ')}
                        </p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#FF5A36] shrink-0 mt-1 transition-colors" />
                    </div>
                  </Link>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* PORTFOLIO: Large Visual Showcase */}
      <section className="py-16 sm:py-24 bg-[#0F172A] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F59E0B]">
                Portfolio Showcase
              </p>
              <h2 className="heading-section font-display font-bold mt-2">
                Selected Studio Concepts
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white hover:text-[#0F172A] transition w-fit"
            >
              View Portfolio
              <ArrowRight className="w-4 h-4" />
            </Link>
          </RevealSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {(() => {
              const lead = PORTFOLIO_ITEMS[0];
              return (
                <Link
                  to={`/portfolio/${lead.slug}`}
                  className="lg:col-span-7 group block space-y-4"
                >
                  <div className="overflow-hidden rounded-xl">
                    <VisualMockup
                      categorySlug={lead.categorySlug}
                      className="aspect-[16/11]"
                      zoomOnHover
                    />
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#F59E0B] transition-colors">
                        {lead.title}
                      </h3>
                      <p className="text-sm text-slate-400 mt-1">
                        {lead.category}
                      </p>
                    </div>
                    <span className="text-xs text-slate-400 shrink-0">
                      {lead.year}
                    </span>
                  </div>
                </Link>
              );
            })()}

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-8">
              {PORTFOLIO_ITEMS.slice(1, 3).map((item) => (
                <Link
                  key={item.slug}
                  to={`/portfolio/${item.slug}`}
                  className="group block space-y-3"
                >
                  <div className="overflow-hidden rounded-xl">
                    <VisualMockup
                      categorySlug={item.categorySlug}
                      className="aspect-[16/10]"
                      zoomOnHover
                    />
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-bold text-white group-hover:text-[#F59E0B] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {item.category}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white shrink-0" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STUDIO APPROACH & PROCESS: Clean Typography, Generous Whitespace */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <RevealSection className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF5A36]">
                Studio Approach
              </p>
              <h2 className="heading-section font-display font-bold text-[#0F172A]">
                Practical Craft Without Vendor Friction.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {COMPANY.philosophy}
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="link-underline text-sm font-semibold text-[#0F172A] hover:text-[#006DB6]"
                >
                  About Brandesk →
                </Link>
              </div>
            </RevealSection>

            <RevealSection delay={0.06} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {WHY_CHOOSE_US.map((item) => (
                <div key={item.title} className="border-t border-slate-300 pt-4">
                  <h3 className="font-display font-semibold text-base text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </RevealSection>
          </div>

          {/* 4-Step Process */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 border-t border-slate-200 pt-10">
            {PROCESS_STEPS.map((p) => (
              <div key={p.step} className="space-y-2">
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

      {/* OFFICES & CLOSING CTA */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {OFFICES.map((office) => (
              <div key={office.id} className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#006DB6]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{office.label}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#0F172A]">
                  {office.city}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {office.address}
                </p>
                <a
                  href={office.mapsQuery}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-block pt-1 text-xs font-semibold text-[#0F172A] hover:text-[#006DB6]"
                >
                  Open Map →
                </a>
              </div>
            ))}
          </div>

          <RevealSection className="rounded-2xl bg-[#0F172A] text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                Explore the Contact &amp; Quote Demo
              </h2>
              <p className="text-slate-300 mt-1.5 text-sm sm:text-base">
                Preview the inquiry flow or inspect the verified company locations.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-6 py-3 text-sm font-semibold text-white hover:bg-[#E64825] transition"
              >
                Contact Demo
                <ArrowRight className="w-4 h-4" />
              </Link>
              <DemoWhatsAppButton
                label="WhatsApp (Demo)"
                className="border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              />
            </div>
          </RevealSection>
        </div>
      </section>
    </>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Phone,
  MessageCircle,
  Check,
} from 'lucide-react';
import SEO from '../components/SEO';
import VisualMockup from '../components/VisualMockup';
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
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <>
      <SEO
        title="Home"
        description="Brandesk — One Stop for Branding. Graphic design, printing & signage, websites, SEO/SMO, mobile apps, software, and business video promos across Visakhapatnam, Hyderabad & Vijayawada."
      />

      {/* HERO SECTION — Asymmetric Editorial + Interactive Studio Preview */}
      <section className="pt-10 pb-16 sm:pt-16 sm:pb-24 border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-6">
              <motion.p
                {...heroMotion(0)}
                className="text-xs font-semibold uppercase tracking-[0.16em] text-[#006DB6]"
              >
                {COMPANY.tagline} · Visakhapatnam · Hyderabad · Vijayawada
              </motion.p>

              <motion.h1
                {...heroMotion(0.06)}
                className="heading-hero font-display font-bold text-[#0F172A]"
              >
                Branding, Print, Websites &amp; Software Built Under One Roof.
              </motion.h1>

              <motion.p
                {...heroMotion(0.12)}
                className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl"
              >
                From logos, visiting cards, and outdoor signage to responsive
                websites, SEO, mobile apps, and business video promos—Brandesk
                helps businesses communicate clearly and stay on budget.
              </motion.p>

              <motion.div
                {...heroMotion(0.18)}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#E64825] transition-colors"
                >
                  Get a Free Quote
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-[#0F172A] hover:border-[#0F172A] transition-colors"
                >
                  Explore Services
                </Link>
              </motion.div>

              <motion.div
                {...heroMotion(0.24)}
                className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500"
              >
                <span>5 Core Disciplines</span>
                <span>·</span>
                <span>16 Specialized Services</span>
                <span>·</span>
                <a
                  href={COMPANY.phoneHref}
                  className="font-medium text-[#0F172A] hover:text-[#006DB6] transition-colors"
                >
                  Call / WhatsApp {COMPANY.phoneDisplay}
                </a>
              </motion.div>
            </div>

            {/* Interactive Discipline Preview */}
            <motion.div {...heroMotion(0.15)} className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between gap-2 overflow-x-auto">
                  {SERVICE_CATEGORIES.map((cat, idx) => (
                    <button
                      key={cat.slug}
                      type="button"
                      onClick={() => setActiveDisciplineIndex(idx)}
                      className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium transition cursor-pointer ${
                        idx === activeDisciplineIndex
                          ? 'bg-[#0F172A] text-white'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {cat.shortTitle}
                    </button>
                  ))}
                </div>

                <VisualMockup categorySlug={activeCat.slug} />

                <div className="p-5 border-t border-slate-100 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-display font-semibold text-sm text-[#0F172A]">
                      {activeCat.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                      {activeCat.services.map((s) => s.name).join(' · ')}
                    </p>
                  </div>
                  <Link
                    to={`/services/${activeCat.slug}`}
                    aria-label={`Explore ${activeCat.title}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-[#0F172A] hover:bg-[#0F172A] hover:text-white transition"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICE CATEGORIES — Editorial Numbered Index + Detail Split */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF5A36]">
                Services
              </p>
              <h2 className="heading-section font-display font-bold text-[#0F172A] mt-2">
                Five Disciplines Covering Brand, Print, Web &amp; Software
              </h2>
            </div>
            <Link
              to="/services"
              className="link-underline text-sm font-semibold text-[#0F172A] hover:text-[#006DB6] w-fit shrink-0"
            >
              See Full Service Directory →
            </Link>
          </RevealSection>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {SERVICE_CATEGORIES.map((cat, idx) => (
              <RevealSection key={cat.slug} delay={idx * 0.03}>
                <div className="py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start group">
                  <div className="lg:col-span-4 flex items-baseline gap-4">
                    <span className="font-display text-sm font-semibold text-slate-400">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] group-hover:text-[#006DB6] transition-colors">
                        <Link to={`/services/${cat.slug}`}>{cat.title}</Link>
                      </h3>
                      <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                        {cat.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-6 flex flex-wrap gap-2 lg:pt-1">
                    {cat.services.map((s) => (
                      <span
                        key={s.name}
                        className="inline-flex items-center rounded-full bg-[#FAF9F6] border border-slate-200 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-slate-700"
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>

                  <div className="lg:col-span-2 lg:text-right lg:pt-1">
                    <Link
                      to={`/services/${cat.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] hover:text-[#FF5A36] transition-colors"
                    >
                      View Details
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT & WHY CHOOSE US — Asymmetric Narrative + Hairline Principles */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <RevealSection className="lg:col-span-5 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF5A36]">
              About Brandesk
            </p>
            <h2 className="heading-section font-display font-bold text-[#0F172A]">
              One Studio Instead of Five Separate Vendors.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {COMPANY.summary}
            </p>
            <blockquote className="border-l-2 border-[#006DB6] pl-5 py-1 text-base font-medium text-[#0F172A] leading-relaxed">
              &ldquo;{COMPANY.philosophy}&rdquo;
            </blockquote>
            <div className="pt-2">
              <Link
                to="/about"
                className="link-underline text-sm font-semibold text-[#0F172A] hover:text-[#006DB6]"
              >
                Read more about how we work →
              </Link>
            </div>
          </RevealSection>

          <RevealSection delay={0.08} className="lg:col-span-7">
            <div className="border-t border-slate-300">
              {WHY_CHOOSE_US.map((item, idx) => (
                <div
                  key={item.title}
                  className="py-6 border-b border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-3"
                >
                  <div className="sm:col-span-5 flex items-start gap-3">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-white">
                      <Check className="w-3 h-3" />
                    </span>
                    <h3 className="font-display font-semibold text-base text-[#0F172A]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-7 text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* PORTFOLIO SHOWCASE — Varied Proportions */}
      <section className="py-16 sm:py-24 bg-[#0F172A] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F59E0B]">
                Portfolio
              </p>
              <h2 className="heading-section font-display font-bold mt-2">
                Selected Work &amp; Studio Specimens
              </h2>
              <p className="text-sm text-slate-400 mt-2">
                Sample layouts representing each Brandesk discipline, ready for verified client project photography.
              </p>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white hover:text-[#0F172A] transition w-fit shrink-0"
            >
              Browse Portfolio
              <ArrowRight className="w-4 h-4" />
            </Link>
          </RevealSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Lead Wide Project */}
            {(() => {
              const lead = PORTFOLIO_ITEMS[0];
              return (
                <Link
                  to={`/portfolio/${lead.slug}`}
                  className="lg:col-span-7 group rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:border-white/30 transition flex flex-col"
                >
                  <div className="overflow-hidden">
                    <div className="group-hover:scale-[1.02] transition-transform duration-300">
                      <VisualMockup categorySlug={lead.categorySlug} />
                    </div>
                  </div>
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#F59E0B]">
                          {lead.category}
                        </span>
                        <span className="text-xs text-slate-400">{lead.year}</span>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-white mt-2 group-hover:text-[#F59E0B] transition-colors">
                        {lead.title}
                      </h3>
                      <p className="text-sm text-slate-300 mt-2 max-w-lg leading-relaxed">
                        {lead.summary}
                      </p>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {lead.deliverables.map((d) => (
                        <span
                          key={d}
                          className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              );
            })()}

            {/* Two Stacked Secondary Projects */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {PORTFOLIO_ITEMS.slice(1, 3).map((item) => (
                <Link
                  key={item.slug}
                  to={`/portfolio/${item.slug}`}
                  className="group rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:border-white/30 transition flex flex-col sm:flex-row lg:flex-col xl:flex-row flex-1"
                >
                  <div className="sm:w-48 lg:w-full xl:w-44 shrink-0 overflow-hidden">
                    <div className="h-full group-hover:scale-[1.03] transition-transform duration-300">
                      <VisualMockup categorySlug={item.categorySlug} compact />
                    </div>
                  </div>
                  <div className="p-5 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#F59E0B]">
                        {item.category}
                      </span>
                      <h3 className="font-display text-lg font-bold text-white mt-1 group-hover:text-[#F59E0B] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-300 mt-1.5 leading-relaxed line-clamp-2">
                        {item.summary}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-white/80 group-hover:text-white">
                      View Case Study <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS — Clean Typographic Steps */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF5A36]">
              Process
            </p>
            <h2 className="heading-section font-display font-bold text-[#0F172A] mt-2">
              From First Brief to Final Delivery
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-slate-200 pt-8">
            {PROCESS_STEPS.map((p) => (
              <div key={p.step} className="space-y-3">
                <span className="font-display text-sm font-bold text-[#006DB6]">
                  Step {p.step}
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
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <RevealSection className="mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF5A36]">
                Offices
              </p>
              <h2 className="heading-section font-display font-bold text-[#0F172A] mt-2">
                Visakhapatnam, Hyderabad &amp; Vijayawada
              </h2>
            </RevealSection>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-slate-200 pt-8">
              {OFFICES.map((office) => (
                <div key={office.id} className="flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#006DB6]">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{office.label}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0F172A] mt-1.5">
                      {office.city}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {office.address}
                    </p>
                  </div>
                  <a
                    href={office.mapsQuery}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline w-fit text-sm font-semibold text-[#0F172A] hover:text-[#006DB6]"
                  >
                    Directions on Google Maps →
                  </a>
                </div>
              ))}
            </div>
          </div>

          <RevealSection className="rounded-2xl bg-[#0F172A] text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                Have a project, print requirement, or website brief?
              </h2>
              <p className="text-slate-300 mt-2 text-sm sm:text-base">
                Share what you need and our team will reply with clear next steps and pricing.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-6 py-3 text-sm font-semibold text-white hover:bg-[#E64825] transition"
              >
                Request a Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                WhatsApp
              </a>
              <a
                href={COMPANY.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
              >
                <Phone className="w-4 h-4" />
                {COMPANY.phoneDisplay}
              </a>
            </div>
          </RevealSection>
        </div>
      </section>
    </>
  );
}

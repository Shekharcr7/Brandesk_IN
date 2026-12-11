import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import SEO from '../components/SEO';
import VisualMockup from '../components/VisualMockup';
import InquiryForm from '../components/InquiryForm';
import { RevealSection } from '../components/MotionPrimitives';
import { SERVICE_CATEGORIES } from '../data/services';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const category = SERVICE_CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    return <Navigate to="/services" replace />;
  }

  const related = SERVICE_CATEGORIES.filter((c) => c.slug !== slug).slice(0, 3);
  const defaultServiceOption = `${category.shortTitle} — ${category.services[0].name}`;

  return (
    <>
      <SEO
        title={category.title}
        description={`${category.title} by Brandesk: ${category.services.map((s) => s.name).join(', ')}.`}
      />

      {/* Service Hero */}
      <section className="pt-10 pb-16 sm:pt-14 sm:pb-20 border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0F172A] mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            All Services
          </Link>

          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF5A36]">
                Service Discipline
              </p>
              <h1 className="heading-hero font-display font-bold text-[#0F172A]">
                {category.title}
              </h1>
              <p className="text-lg text-slate-700 font-medium leading-relaxed">
                {category.tagline}
              </p>
              <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                {category.description}
              </p>
              <div className="pt-2">
                <a
                  href="#service-inquiry"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-6 py-3 text-sm font-semibold text-white hover:bg-[#E64825] transition"
                >
                  Request a Quote for {category.shortTitle}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-xs">
              <VisualMockup categorySlug={category.slug} />
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Included Services — Editorial List */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="mb-10">
            <h2 className="heading-section font-display font-bold text-[#0F172A]">
              Services Included
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 border-t border-slate-200 pt-8">
            {category.services.map((s, idx) => (
              <div key={s.name} className="space-y-2">
                <span className="text-xs font-bold text-[#006DB6]">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-xl font-bold text-[#0F172A]">
                  {s.name}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits & Visual Examples */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <RevealSection className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF5A36]">
              What You Can Expect
            </p>
            <h2 className="font-display text-2xl font-bold text-[#0F172A] mt-2 mb-6">
              Practical Standards Across Every Deliverable
            </h2>
            <ul className="divide-y divide-slate-200 border-y border-slate-200">
              {category.benefits.map((b) => (
                <li key={b} className="py-4 flex items-start gap-3">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-white">
                    <Check className="w-3 h-3" />
                  </span>
                  <span className="text-sm sm:text-base text-slate-700">{b}</span>
                </li>
              ))}
            </ul>
          </RevealSection>

          <RevealSection delay={0.08} className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF5A36]">
              Sample Deliverable Specs
            </p>
            <div className="space-y-4">
              {category.examples.map((ex) => (
                <div
                  key={ex.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#006DB6]">
                    {ex.type}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0F172A] mt-1">
                    {ex.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    {ex.caption}
                  </p>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 bg-white border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">
              Explore Other Disciplines
            </h2>
            <Link
              to="/services"
              className="link-underline text-sm font-semibold text-[#0F172A] hover:text-[#006DB6]"
            >
              All Services →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-slate-200 pt-8">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                to={`/services/${rel.slug}`}
                className="group space-y-2"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-[#006DB6]">
                  {rel.shortTitle}
                </span>
                <h3 className="font-display font-bold text-lg text-[#0F172A] group-hover:text-[#FF5A36] transition-colors">
                  {rel.title}
                </h3>
                <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                  {rel.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Project Inquiry Section */}
      <section id="service-inquiry" className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <InquiryForm
            inquiryType="service"
            defaultService={defaultServiceOption}
            title={`Ask About ${category.title}`}
            subtitle="Tell us what you need and our team will get back to you with a practical estimate."
          />
        </div>
      </section>
    </>
  );
}

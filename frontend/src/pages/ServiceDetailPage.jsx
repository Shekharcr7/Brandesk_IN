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
  const defaultServiceOption = `${category.shortTitle}: ${category.services[0].name}`;

  return (
    <>
      <SEO
        title={category.title}
        description={`${category.title}: ${category.services.map((s) => s.name).join(', ')}.`}
      />

      {/* Service Hero */}
      <section className="pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0F172A] mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            All Services
          </Link>

          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF5A36]">
                {category.shortTitle}
              </p>
              <h1 className="heading-hero font-display font-bold text-[#0F172A]">
                {category.title}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                {category.description}
              </p>
              <div className="pt-2">
                <a
                  href="#service-inquiry"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#FF5A36] transition"
                >
                  Inquiry Preview
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 overflow-hidden rounded-xl">
              <VisualMockup
                categorySlug={category.slug}
                className="aspect-[16/11]"
                priority
              />
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Included Services */}
      <section className="py-16 bg-white border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="heading-section font-display font-bold text-[#0F172A] mb-8">
            Included Services
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 border-t border-slate-200 pt-8">
            {category.services.map((s, idx) => (
              <div key={s.name} className="space-y-1.5">
                <span className="text-xs font-bold text-[#006DB6]">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-lg font-bold text-[#0F172A]">
                  {s.name}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits & Demo Specs */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <RevealSection className="lg:col-span-6">
            <h2 className="font-display text-2xl font-bold text-[#0F172A] mb-6">
              Deliverable Standards
            </h2>
            <ul className="divide-y divide-slate-200 border-y border-slate-200">
              {category.benefits.map((b) => (
                <li key={b} className="py-3.5 flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#006DB6] shrink-0 mt-1" />
                  <span className="text-sm text-slate-700">{b}</span>
                </li>
              ))}
            </ul>
          </RevealSection>

          <RevealSection delay={0.06} className="lg:col-span-6 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#0F172A] mb-6">
              Sample Visual Formats
            </h2>
            {category.examples.map((ex) => (
              <div
                key={ex.title}
                className="border-t border-slate-200 pt-4"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#006DB6]">
                  {ex.type}
                </span>
                <h3 className="font-display text-lg font-bold text-[#0F172A] mt-0.5">
                  {ex.title}
                </h3>
                <p className="text-sm text-slate-600 mt-1">{ex.caption}</p>
              </div>
            ))}
          </RevealSection>
        </div>
      </section>

      {/* Related Disciplines */}
      <section className="py-14 bg-white border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              Related Services
            </h2>
            <Link
              to="/services"
              className="link-underline text-sm font-semibold text-[#0F172A] hover:text-[#006DB6]"
            >
              All Services →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                to={`/services/${rel.slug}`}
                className="group space-y-3"
              >
                <div className="overflow-hidden rounded-xl">
                  <VisualMockup
                    categorySlug={rel.slug}
                    className="aspect-[16/10]"
                    zoomOnHover
                  />
                </div>
                <h3 className="font-display font-bold text-base text-[#0F172A] group-hover:text-[#FF5A36] transition-colors">
                  {rel.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Project Inquiry Demo */}
      <section id="service-inquiry" className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <InquiryForm
            defaultService={defaultServiceOption}
            title={`Inquire About ${category.title}`}
            subtitle="Preview of the service inquiry form (disabled in portfolio demo)."
          />
        </div>
      </section>
    </>
  );
}

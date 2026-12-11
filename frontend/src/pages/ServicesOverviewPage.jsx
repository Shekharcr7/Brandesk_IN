import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import SEO from '../components/SEO';
import VisualMockup from '../components/VisualMockup';
import { RevealSection } from '../components/MotionPrimitives';
import { SERVICE_CATEGORIES } from '../data/services';

export default function ServicesOverviewPage() {
  return (
    <>
      <SEO
        title="Services"
        description="Explore Brandesk's complete service directory: Branding & Graphic Design, Printing & Signage, Digital Solutions, Technology Solutions, and Media Production."
      />

      <section className="pt-12 pb-14 sm:pt-20 sm:pb-16 border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF5A36]">
              Services Directory
            </p>
            <h1 className="heading-hero font-display font-bold text-[#0F172A] mt-3">
              Five Disciplines. One Coordinated Team.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              From a single visiting card or storefront board to a full website,
              SEO campaign, or custom mobile app—explore each category below.
            </p>
          </RevealSection>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 divide-y divide-slate-200">
          {SERVICE_CATEGORIES.map((cat, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <RevealSection key={cat.slug} className="py-12 sm:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Visual Specimen */}
                  <div
                    className={`lg:col-span-5 rounded-2xl border border-slate-200 overflow-hidden bg-white ${
                      reverse ? 'lg:order-2' : ''
                    }`}
                  >
                    <VisualMockup categorySlug={cat.slug} />
                  </div>

                  {/* Category Details */}
                  <div className={`lg:col-span-7 space-y-5 ${reverse ? 'lg:order-1' : ''}`}>
                    <div className="flex items-center gap-3">
                      <span className="font-display text-xs font-bold text-slate-400">
                        0{idx + 1}
                      </span>
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: cat.accent }}
                      />
                      <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                        {cat.shortTitle}
                      </span>
                    </div>

                    <h2 className="heading-section font-display font-bold text-[#0F172A]">
                      {cat.title}
                    </h2>
                    <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                      {cat.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 pt-2 border-t border-slate-200/80">
                      {cat.services.map((service) => (
                        <div key={service.name} className="pt-2">
                          <h3 className="font-display font-semibold text-sm text-[#0F172A]">
                            {service.name}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                            {service.description}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3">
                      <Link
                        to={`/services/${cat.slug}`}
                        className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#FF5A36] transition-colors"
                      >
                        Explore {cat.shortTitle}
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </RevealSection>
            );
          })}
        </div>
      </section>

      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-2xl bg-[#0F172A] text-white p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Combining Branding, Print &amp; Digital?
            </h2>
            <p className="text-slate-300 mt-2 text-sm sm:text-base">
              Share your launch checklist and we will put together one unified estimate.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#E64825] transition shrink-0"
          >
            Request a Custom Quote
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

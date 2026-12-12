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
        description="Explore Brandesk services across Branding & Graphic Design, Printing & Signage, Digital Solutions, Technology Solutions, and Media Production."
      />

      <section className="pt-12 pb-12 sm:pt-20 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF5A36]">
              Services
            </p>
            <h1 className="heading-hero font-display font-bold text-[#0F172A] mt-3">
              Five Disciplines Under One Roof.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              From logos and storefront boards to websites, apps, and promo videos.
            </p>
          </RevealSection>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 divide-y divide-slate-200 border-t border-slate-200">
          {SERVICE_CATEGORIES.map((cat, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <RevealSection key={cat.slug} className="py-12 sm:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div
                    className={`lg:col-span-6 overflow-hidden rounded-xl ${
                      reverse ? 'lg:order-2' : ''
                    }`}
                  >
                    <VisualMockup
                      categorySlug={cat.slug}
                      className="aspect-[16/11]"
                    />
                  </div>

                  <div className={`lg:col-span-6 space-y-5 ${reverse ? 'lg:order-1' : ''}`}>
                    <span className="font-display text-xs font-bold text-[#006DB6]">
                      0{idx + 1}
                    </span>

                    <h2 className="heading-section font-display font-bold text-[#0F172A]">
                      {cat.title}
                    </h2>
                    <p className="text-base text-slate-600 leading-relaxed">
                      {cat.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {cat.services.map((service) => (
                        <span
                          key={service.name}
                          className="rounded-full bg-white border border-slate-200 px-3.5 py-1.5 text-xs font-medium text-slate-700"
                        >
                          {service.name}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2">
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
              Need Multiple Disciplines Together?
            </h2>
            <p className="text-slate-300 mt-1.5 text-sm sm:text-base">
              Preview the combined project inquiry flow on our Contact Demo page.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-7 py-3 text-sm font-semibold text-white hover:bg-[#E64825] transition shrink-0"
          >
            Contact Demo
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

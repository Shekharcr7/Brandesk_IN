import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SEO from '../components/SEO';
import VisualMockup from '../components/VisualMockup';
import { RevealSection } from '../components/MotionPrimitives';
import { PORTFOLIO_ITEMS } from '../data/portfolio';
import { SERVICE_CATEGORIES } from '../data/services';

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...SERVICE_CATEGORIES.map((c) => c.title)];
  const filtered =
    activeCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <>
      <SEO
        title="Portfolio"
        description="Explore Brandesk's portfolio showcase across Branding & Graphic Design, Printing & Signage, Digital Solutions, Technology Solutions, and Media Production."
      />

      <section className="pt-12 pb-12 sm:pt-20 sm:pb-14 border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF5A36]">
              Our Work
            </p>
            <h1 className="heading-hero font-display font-bold text-[#0F172A] mt-3">
              Portfolio &amp; Discipline Specimens
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Structured sample showcases organized by service discipline—ready
              to be replaced with verified Brandesk client work and photography.
            </p>
          </RevealSection>

          <div
            role="tablist"
            aria-label="Filter portfolio by category"
            className="mt-8 flex flex-wrap gap-2"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#0F172A] text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-[#0F172A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {filtered.map((item, idx) => {
              const isLead = activeCategory === 'All' && idx === 0;
              return (
                <Link
                  key={item.slug}
                  to={`/portfolio/${item.slug}`}
                  className={`${
                    isLead ? 'md:col-span-12 lg:grid lg:grid-cols-12' : 'md:col-span-6'
                  } group rounded-2xl bg-white border border-slate-200 overflow-hidden hover:border-slate-300 hover:shadow-md transition-all duration-300`}
                >
                  <div
                    className={`${
                      isLead ? 'lg:col-span-7' : ''
                    } overflow-hidden border-b lg:border-b-0 ${
                      isLead ? 'lg:border-r border-slate-100' : 'border-slate-100'
                    }`}
                  >
                    <div className="h-full group-hover:scale-[1.02] transition-transform duration-300">
                      <VisualMockup categorySlug={item.categorySlug} compact={!isLead} />
                    </div>
                  </div>

                  <div
                    className={`${
                      isLead ? 'lg:col-span-5' : ''
                    } p-6 sm:p-7 flex flex-col justify-between`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#006DB6]">
                          {item.category}
                        </span>
                        <span className="text-xs text-slate-400">{item.year}</span>
                      </div>
                      <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] mt-2 group-hover:text-[#FF5A36] transition-colors">
                        {item.title}
                      </h2>
                      <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {item.deliverables.map((d) => (
                          <span
                            key={d}
                            className="rounded-full bg-[#FAF9F6] border border-slate-200 px-2.5 py-0.5 text-[11px] font-medium text-slate-600"
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#FF5A36] shrink-0" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

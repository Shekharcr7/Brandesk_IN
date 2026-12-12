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
        description="Visual portfolio showcase for the Brandesk Website Redesign Concept across branding, print, digital, technology, and media."
      />

      <section className="pt-12 pb-10 sm:pt-20 sm:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF5A36]">
              Portfolio
            </p>
            <h1 className="heading-hero font-display font-bold text-[#0F172A] mt-3">
              Selected Studio Concepts
            </h1>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Demonstration visuals representing each discipline, ready to be replaced with verified client projects.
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

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-12">
            {filtered.map((item, idx) => {
              const isLead = activeCategory === 'All' && idx === 0;
              return (
                <Link
                  key={item.slug}
                  to={`/portfolio/${item.slug}`}
                  className={`${
                    isLead ? 'md:col-span-12' : 'md:col-span-6'
                  } group block space-y-4`}
                >
                  <div className="overflow-hidden rounded-xl">
                    <VisualMockup
                      categorySlug={item.categorySlug}
                      className={isLead ? 'aspect-[16/9]' : 'aspect-[4/3]'}
                      zoomOnHover
                    />
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-semibold uppercase tracking-wider text-[#006DB6]">
                          {item.category}
                        </span>
                        <span className="text-slate-400">·</span>
                        <span className="text-slate-500">{item.year}</span>
                      </div>
                      <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] mt-1 group-hover:text-[#FF5A36] transition-colors">
                        {item.title}
                      </h2>
                      <p className="text-sm text-slate-600 mt-1 max-w-xl">
                        {item.summary}
                      </p>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-[#FF5A36] shrink-0 mt-1 transition-colors" />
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

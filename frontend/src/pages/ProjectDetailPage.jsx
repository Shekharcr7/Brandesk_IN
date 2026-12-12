import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import VisualMockup from '../components/VisualMockup';
import { RevealSection } from '../components/MotionPrimitives';
import { PORTFOLIO_ITEMS } from '../data/portfolio';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = PORTFOLIO_ITEMS.find((p) => p.slug === slug);

  if (!project) {
    return <Navigate to="/portfolio" replace />;
  }

  return (
    <>
      <SEO title={project.title} description={project.summary} />

      <section className="pt-10 pb-20 sm:pt-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0F172A] mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Portfolio
          </Link>

          <RevealSection className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="font-semibold uppercase tracking-widest text-[#006DB6]">
                {project.category}
              </span>
              <span className="text-slate-400">·</span>
              <span className="font-medium text-amber-700">{project.year}</span>
            </div>
            <h1 className="heading-hero font-display font-bold text-[#0F172A]">
              {project.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {project.summary}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {project.deliverables.map((d) => (
                <span
                  key={d}
                  className="rounded-full bg-white border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700"
                >
                  {d}
                </span>
              ))}
            </div>
          </RevealSection>

          <div className="mt-10 space-y-2">
            <div className="overflow-hidden rounded-xl">
              <VisualMockup
                categorySlug={project.categorySlug}
                className="aspect-[16/10]"
                priority
              />
            </div>
            <p className="text-xs text-slate-500">
              Demonstration studio visual. Replace with verified client project photography when available.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-slate-200 pt-8">
            <div>
              <h2 className="font-display font-bold text-base text-[#0F172A]">
                Brief
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {project.challenge}
              </p>
            </div>
            <div>
              <h2 className="font-display font-bold text-base text-[#0F172A]">
                Approach
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {project.solution}
              </p>
            </div>
            <div>
              <h2 className="font-display font-bold text-base text-[#0F172A]">
                Deliverables
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {project.outcome}
              </p>
            </div>
          </div>

          <div className="mt-14 rounded-2xl bg-[#0F172A] text-white p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold">
                Explore {project.category}
              </h3>
              <p className="text-sm text-slate-300 mt-1">
                See included deliverables or preview the inquiry layout.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to={`/services/${project.categorySlug}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition"
              >
                View Service
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#E64825] transition"
              >
                Contact Demo
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

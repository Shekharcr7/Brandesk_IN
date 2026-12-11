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

      <section className="pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0F172A] mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Link>

          <RevealSection className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#006DB6]">
                {project.category}
              </span>
              <span className="text-xs text-slate-400">·</span>
              <span className="text-xs font-medium text-amber-700">
                {project.year}
              </span>
            </div>
            <h1 className="heading-hero font-display font-bold text-[#0F172A]">
              {project.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
              {project.summary}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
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

          {/* Visual Showcase Specimen */}
          <div className="mt-10 rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-xs">
            <VisualMockup categorySlug={project.categorySlug} />
            <div className="px-5 py-3 bg-[#FAF9F6] border-t border-slate-200 text-xs text-slate-500">
              Sample studio mockup — replace with verified client photography when publishing this case study.
            </div>
          </div>

          {/* Editorial Breakdown */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-slate-200 pt-8">
            <div>
              <h2 className="font-display font-bold text-base text-[#0F172A]">
                Brief &amp; Context
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {project.challenge}
              </p>
            </div>
            <div>
              <h2 className="font-display font-bold text-base text-[#0F172A]">
                Execution
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {project.solution}
              </p>
            </div>
            <div>
              <h2 className="font-display font-bold text-base text-[#0F172A]">
                Deliverable Notes
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {project.outcome}
              </p>
            </div>
          </div>

          <div className="mt-14 rounded-2xl bg-[#0F172A] text-white p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold">
                Planning a similar project?
              </h3>
              <p className="text-sm text-slate-300 mt-1">
                Explore {project.category} or ask our team for a practical estimate.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to={`/services/${project.categorySlug}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition"
              >
                Explore Service
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#E64825] transition"
              >
                Request a Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

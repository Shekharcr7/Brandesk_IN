import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SEO from '../components/SEO';

export default function NotFoundPage() {
  return (
    <>
      <SEO title="Page Not Found" description="The page you are looking for could not be found." />
      <section className="py-24 sm:py-32 text-center px-4">
        <div className="mx-auto max-w-xl">
          <p className="font-display text-7xl font-extrabold text-[#FF5A36]">404</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] mt-4">
            Page Not Found
          </h1>
          <p className="mt-3 text-base text-slate-600">
            The page you requested doesn’t exist or may have moved.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#FF5A36] transition"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] hover:border-[#0F172A] transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { SERVICE_CATEGORIES } from '../data/services';

export default function SitemapPage() {
  return (
    <>
      <SEO title="Sitemap" description="Page directory for the Brandesk Website Redesign Concept." />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF5A36]">
            Directory
          </p>
          <h1 className="heading-section font-display font-bold text-[#0F172A] mt-2">
            Sitemap
          </h1>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-slate-200 pt-8">
            <div>
              <h2 className="font-display text-base font-bold text-[#0F172A] mb-4">
                Pages
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-700">
                <li><Link to="/" className="hover:text-[#FF5A36]">Home</Link></li>
                <li><Link to="/about" className="hover:text-[#FF5A36]">About Us</Link></li>
                <li><Link to="/services" className="hover:text-[#FF5A36]">Services Overview</Link></li>
                <li><Link to="/portfolio" className="hover:text-[#FF5A36]">Portfolio</Link></li>
                <li><Link to="/contact" className="hover:text-[#FF5A36]">Contact Demo</Link></li>
                <li><Link to="/careers" className="hover:text-[#FF5A36]">Careers Demo</Link></li>
                <li><Link to="/feedback" className="hover:text-[#FF5A36]">Feedback Demo</Link></li>
                <li><Link to="/privacy-policy" className="hover:text-[#FF5A36]">Privacy Policy</Link></li>
                <li><Link to="/terms-and-conditions" className="hover:text-[#FF5A36]">Terms &amp; Conditions</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-base font-bold text-[#0F172A] mb-4">
                Service Categories
              </h2>
              <ul className="space-y-3 text-sm text-slate-700">
                {SERVICE_CATEGORIES.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      to={`/services/${cat.slug}`}
                      className="font-semibold text-[#0F172A] hover:text-[#FF5A36]"
                    >
                      {cat.title}
                    </Link>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {cat.services.map((s) => s.name).join(', ')}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

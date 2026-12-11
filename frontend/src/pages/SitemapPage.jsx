import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { SERVICE_CATEGORIES } from '../data/services';

export default function SitemapPage() {
  return (
    <>
      <SEO title="Sitemap" description="Complete page directory for the Brandesk website." />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#FF5A36]">
            Navigation
          </p>
          <h1 className="font-display text-4xl font-extrabold text-[#0F172A] mt-2">
            Website Sitemap
          </h1>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 bg-white rounded-3xl border border-slate-200 p-8">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F172A] mb-4">
                Main Pages
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-700">
                <li><Link to="/" className="hover:text-[#FF5A36]">Home</Link></li>
                <li><Link to="/about" className="hover:text-[#FF5A36]">About Us</Link></li>
                <li><Link to="/services" className="hover:text-[#FF5A36]">Services Overview</Link></li>
                <li><Link to="/portfolio" className="hover:text-[#FF5A36]">Portfolio / Our Work</Link></li>
                <li><Link to="/contact" className="hover:text-[#FF5A36]">Contact Us</Link></li>
                <li><Link to="/careers" className="hover:text-[#FF5A36]">Careers</Link></li>
                <li><Link to="/feedback" className="hover:text-[#FF5A36]">Feedback</Link></li>
                <li><Link to="/privacy-policy" className="hover:text-[#FF5A36]">Privacy Policy</Link></li>
                <li><Link to="/terms-and-conditions" className="hover:text-[#FF5A36]">Terms &amp; Conditions</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-[#0F172A] mb-4">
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
                      {cat.services.map((s) => s.name).join(' · ')}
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

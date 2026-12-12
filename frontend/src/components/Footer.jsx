import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  ArrowUp,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import DemoWhatsAppButton from './DemoWhatsAppButton';
import { COMPANY, OFFICES, DEMO_DISCLAIMER } from '../data/company';
import { SERVICE_CATEGORIES } from '../data/services';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B1120] text-slate-300 border-t border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-10">
        {/* Top Row: Brand & Reference Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <Link to="/" aria-label="Brandesk Redesign Concept Home" className="inline-block">
              <BrandLogo dark />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              {COMPANY.summary}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#E64825] transition-colors"
              >
                Contact Demo
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <DemoWhatsAppButton
                label="WhatsApp (Demo)"
                className="border border-white/15 bg-white/5 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-white/10"
              />
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                Reference Email (Demo Display)
              </p>
              <p className="flex items-center gap-2 font-display text-base sm:text-lg font-semibold text-white break-all">
                <Mail className="w-4 h-4 text-[#FF5A36] shrink-0" />
                {COMPANY.email}
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                Reference Phone (Demo Display)
              </p>
              <p className="flex items-center gap-2 font-display text-base sm:text-lg font-semibold text-white">
                <Phone className="w-4 h-4 text-[#006DB6] shrink-0" />
                {COMPANY.phoneDisplay}
              </p>
            </div>
          </div>
        </div>

        {/* Middle Directory: Links & Offices */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-12 border-b border-white/10">
          <div className="lg:col-span-5 grid grid-cols-2 gap-8">
            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-slate-400 mb-4">
                Services
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/services" className="link-underline text-slate-200 hover:text-white">
                    All Services
                  </Link>
                </li>
                {SERVICE_CATEGORIES.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      to={`/services/${cat.slug}`}
                      className="link-underline text-slate-400 hover:text-white"
                    >
                      {cat.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-slate-400 mb-4">
                Pages
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/about" className="link-underline text-slate-300 hover:text-white">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/portfolio" className="link-underline text-slate-300 hover:text-white">
                    Portfolio
                  </Link>
                </li>
                <li>
                  <Link to="/careers" className="link-underline text-slate-300 hover:text-white">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link to="/feedback" className="link-underline text-slate-300 hover:text-white">
                    Feedback
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="link-underline text-slate-300 hover:text-white">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-8">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-slate-400 mb-4">
              Reference Offices
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {OFFICES.map((office) => (
                <div key={office.id} className="space-y-1.5">
                  <p className="font-display text-sm font-bold text-white">
                    {office.city}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-400">
                    {office.address}
                  </p>
                  <a
                    href={office.mapsQuery}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 pt-1 text-[11px] font-semibold text-[#F59E0B] hover:text-white transition-colors"
                  >
                    <MapPin className="w-3 h-3" />
                    Map
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Independent Project Disclaimer */}
        <div className="py-6 border-b border-white/10">
          <p className="text-xs sm:text-sm leading-relaxed text-slate-300 max-w-4xl">
            <span className="font-semibold text-white">Portfolio Disclaimer: </span>
            {DEMO_DISCLAIMER}
          </p>
        </div>

        {/* Bottom Legal & Back-to-Top */}
        <div className="pt-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-400">
          <p className="text-slate-300">
            © {year} Portfolio Redesign Concept. Brandesk Reference Showcase.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/sitemap" className="hover:text-white transition-colors">
              Sitemap
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-slate-200 hover:bg-white hover:text-[#0B1120] transition cursor-pointer"
            >
              Top
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

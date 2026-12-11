import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ArrowUpRight,
  ArrowUp,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { COMPANY, OFFICES } from '../data/company';
import { SERVICE_CATEGORIES } from '../data/services';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B1120] text-slate-300 border-t border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-10">
        {/* Top Editorial Band: Brand Identity + Big Direct Contact */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <Link to="/" aria-label="Brandesk Home" className="inline-block">
              <BrandLogo dark />
            </Link>
            <p className="text-sm sm:text-base leading-relaxed text-slate-400 max-w-sm">
              {COMPANY.summary}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#E64825] transition-colors"
              >
                Get a Free Quote
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-8 flex flex-col justify-between space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F59E0B]">
                Direct Inquiries
              </p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <a
                  href={COMPANY.emailHref}
                  className="group block rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-white/25 hover:bg-white/[0.06] transition"
                >
                  <span className="flex items-center gap-2 text-xs text-slate-400">
                    <Mail className="w-3.5 h-3.5 text-[#FF5A36]" />
                    Email Us
                  </span>
                  <span className="mt-2 block font-display text-lg sm:text-xl font-semibold text-white group-hover:text-[#F59E0B] transition-colors break-all">
                    {COMPANY.email}
                  </span>
                </a>

                <a
                  href={COMPANY.phoneHref}
                  className="group block rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-white/25 hover:bg-white/[0.06] transition"
                >
                  <span className="flex items-center gap-2 text-xs text-slate-400">
                    <Phone className="w-3.5 h-3.5 text-[#006DB6]" />
                    Call / WhatsApp
                  </span>
                  <span className="mt-2 block font-display text-lg sm:text-xl font-semibold text-white group-hover:text-[#F59E0B] transition-colors">
                    {COMPANY.phoneDisplay}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Directory: Navigation Links + Architectural 3-Office Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-14 border-b border-white/10">
          {/* Navigation Links */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-8">
            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-slate-400 mb-5">
                Services
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link
                    to="/services"
                    className="link-underline text-slate-200 hover:text-white transition-colors"
                  >
                    All Services
                  </Link>
                </li>
                {SERVICE_CATEGORIES.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      to={`/services/${cat.slug}`}
                      className="link-underline text-slate-400 hover:text-white transition-colors"
                    >
                      {cat.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-slate-400 mb-5">
                Company
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link
                    to="/about"
                    className="link-underline text-slate-300 hover:text-white transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/portfolio"
                    className="link-underline text-slate-300 hover:text-white transition-colors"
                  >
                    Portfolio
                  </Link>
                </li>
                <li>
                  <Link
                    to="/careers"
                    className="link-underline text-slate-300 hover:text-white transition-colors"
                  >
                    Careers
                  </Link>
                </li>
                <li>
                  <Link
                    to="/feedback"
                    className="link-underline text-slate-300 hover:text-white transition-colors"
                  >
                    Feedback
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="link-underline text-slate-300 hover:text-white transition-colors"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Offices Grid */}
          <div className="lg:col-span-7 lg:pl-8">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-slate-400 mb-5">
              Our Offices
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {OFFICES.map((office) => (
                <div
                  key={office.id}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-display text-sm font-bold text-white">
                        {office.city}
                      </span>
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-slate-300">
                        {office.label === 'Headquarters' ? 'HQ' : 'Branch'}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-400">
                      {office.address}
                    </p>
                  </div>
                  <a
                    href={office.mapsQuery}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold text-[#F59E0B] hover:text-white transition-colors"
                  >
                    <MapPin className="w-3 h-3" />
                    View Map
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal & Back-to-Top Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="text-slate-300">
              © {year} {COMPANY.name} sample create by <a className='text-blue-400' href="https://portfolio-phzg.vercel.app">Chandra Shekhar</a>. All rights reserved.
            </p>
            <span className="hidden sm:inline text-slate-700">|</span>
            <span>{COMPANY.tagline}</span>
          </div>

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
            <Link to="/admin" className="hover:text-white transition-colors">
              Admin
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

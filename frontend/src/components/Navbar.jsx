import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, ArrowRight, Phone } from 'lucide-react';
import BrandLogo from './BrandLogo';
import ServiceIcon from './ServiceIcon';
import { SERVICE_CATEGORIES } from '../data/services';
import { COMPANY } from '../data/company';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors py-1 ${
      isActive
        ? 'text-[#006DB6] font-semibold'
        : 'text-slate-700 hover:text-[#0F172A]'
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
      isActive
        ? 'bg-[#006DB6]/10 text-[#006DB6] font-semibold'
        : 'text-[#0F172A] hover:bg-[#FAF9F6]'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[#FAF9F6]/95 backdrop-blur-md border-b border-slate-200/80'
          : 'bg-[#FAF9F6]/85 backdrop-blur-xs border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link to="/" aria-label="Brandesk Home" className="shrink-0">
            <BrandLogo />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About Us
            </NavLink>

            {/* Services Mega Menu */}
            <div
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button
                type="button"
                onClick={() => setMegaOpen((o) => !o)}
                aria-expanded={megaOpen}
                aria-haspopup="true"
                className={`inline-flex items-center gap-1 text-sm font-medium transition-colors cursor-pointer py-2 ${
                  location.pathname.startsWith('/services')
                    ? 'text-[#006DB6] font-semibold'
                    : 'text-slate-700 hover:text-[#0F172A]'
                }`}
              >
                Services
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    megaOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {megaOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[780px] max-w-[92vw]"
                  >
                    <div className="rounded-2xl bg-white border border-slate-200 shadow-xl p-6">
                      <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                        <div>
                          <p className="font-display font-bold text-sm text-[#0F172A]">
                            Services by Discipline
                          </p>
                          <p className="text-xs text-slate-500">
                            Branding, Print, Digital Marketing, Software &amp; Video
                          </p>
                        </div>
                        <Link
                          to="/services"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#006DB6] hover:underline"
                        >
                          All Services Overview <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        {SERVICE_CATEGORIES.map((cat) => (
                          <Link
                            key={cat.slug}
                            to={`/services/${cat.slug}`}
                            className="group rounded-xl p-3 hover:bg-[#FAF9F6] transition border border-transparent hover:border-slate-200/80"
                          >
                            <div className="flex items-center gap-2.5 mb-2">
                              <span
                                className="flex h-8 w-8 items-center justify-center rounded-lg text-white shrink-0"
                                style={{ backgroundColor: cat.accent }}
                              >
                                <ServiceIcon name={cat.iconName} className="w-4 h-4" />
                              </span>
                              <span className="font-display font-semibold text-sm text-[#0F172A] group-hover:text-[#006DB6] transition-colors">
                                {cat.title}
                              </span>
                            </div>
                            <ul className="space-y-1 pl-10">
                              {cat.services.map((s) => (
                                <li key={s.name} className="text-xs text-slate-500">
                                  {s.name}
                                </li>
                              ))}
                            </ul>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink to="/portfolio" className={navLinkClass}>
              Portfolio
            </NavLink>
            <NavLink to="/careers" className={navLinkClass}>
              Careers
            </NavLink>
            <NavLink to="/feedback" className={navLinkClass}>
              Feedback
            </NavLink>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-[#006DB6] px-2.5 py-2 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#006DB6]" />
              <span>{COMPANY.phoneDisplay}</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#FF5A36] transition-colors"
            >
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center rounded-xl p-2.5 text-[#0F172A] hover:bg-slate-200/60 transition cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden border-t border-slate-200 bg-white"
          >
            <div className="px-4 py-5 space-y-1.5 max-h-[80vh] overflow-y-auto">
              <NavLink to="/" end className={mobileLinkClass}>
                Home
              </NavLink>
              <NavLink to="/about" className={mobileLinkClass}>
                About Us
              </NavLink>

              <div>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((s) => !s)}
                  aria-expanded={mobileServicesOpen}
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-medium cursor-pointer ${
                    location.pathname.startsWith('/services')
                      ? 'bg-[#006DB6]/10 text-[#006DB6] font-semibold'
                      : 'text-[#0F172A] hover:bg-[#FAF9F6]'
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${
                      mobileServicesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileServicesOpen && (
                  <div className="pl-4 pr-2 py-2 space-y-1">
                    <Link
                      to="/services"
                      className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#006DB6]"
                    >
                      All Services Overview
                    </Link>
                    {SERVICE_CATEGORIES.map((cat) => (
                      <Link
                        key={cat.slug}
                        to={`/services/${cat.slug}`}
                        className="block rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-[#FAF9F6]"
                      >
                        {cat.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <NavLink to="/portfolio" className={mobileLinkClass}>
                Portfolio
              </NavLink>
              <NavLink to="/careers" className={mobileLinkClass}>
                Careers
              </NavLink>
              <NavLink to="/feedback" className={mobileLinkClass}>
                Feedback
              </NavLink>

              <div className="pt-4 mt-2 border-t border-slate-100 flex flex-col gap-3">
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-[#0F172A]"
                >
                  <Phone className="w-4 h-4 text-[#006DB6]" />
                  {COMPANY.phoneDisplay}
                </a>
                <Link
                  to="/contact"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#FF5A36] px-5 py-3 text-sm font-semibold text-white"
                >
                  Get a Free Quote
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

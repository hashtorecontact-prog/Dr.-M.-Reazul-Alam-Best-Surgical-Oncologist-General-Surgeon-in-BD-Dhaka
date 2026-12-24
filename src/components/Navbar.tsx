import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, CalendarCheck } from 'lucide-react';
import { buildWhatsAppAppointmentLink, getDoctorProfile } from '../data/doctorProfile';
import { useLanguage } from '../context/LanguageContext';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();
  const profile = getDoctorProfile(language);

  const navItems = [
    { label: t('Home', 'হোম'), to: '/' },
    { label: t('About', 'পরিচিতি'), to: '/about' },
    { label: t('Treatments', 'চিকিৎসা সেবা'), to: '/treatments' },
    { label: t('Experience', 'অভিজ্ঞতা'), to: '/experience' },
    { label: t('Blogs', 'ব্লগ'), to: '/blogs' },
    { label: t('Contact', 'যোগাযোগ'), to: '/contact' },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#ECE8F0] shadow-[0_4px_24px_rgba(32,32,43,0.05)]'
          : 'bg-white/90 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-14 md:h-[72px] max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Clean single-line Brand Wordmark */}
        <Link
          to="/"
          className="font-display text-base sm:text-lg md:text-[19px] font-bold tracking-tight text-[#20202B] hover:text-[#48266D] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7545A6] rounded-md"
        >
          {profile.name}
        </Link>

        {/* Zone 2: Single-line navigation links with animated underline */}
        <nav
          aria-label={t('Primary Navigation', 'প্রধান নেভিগেশন')}
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `group relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7545A6] rounded-sm ${
                  isActive
                    ? 'text-[#48266D]'
                    : 'text-[#6B6874] hover:text-[#20202B]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#7545A6] transition-transform duration-200 origin-left ${
                      isActive
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div
            role="group"
            aria-label={t('Language switch', 'ভাষা পরিবর্তন')}
            className="inline-flex items-center rounded-lg border border-[#E8DDF2] bg-[#FAF9FC] p-0.5 shrink-0"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`rounded-md px-2 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                language === 'en'
                  ? 'bg-[#7545A6] text-white shadow-xs'
                  : 'text-[#48266D] hover:text-[#20202B]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('bn')}
              aria-pressed={language === 'bn'}
              className={`rounded-md px-2 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                language === 'bn'
                  ? 'bg-[#7545A6] text-white shadow-xs'
                  : 'text-[#48266D] hover:text-[#20202B]'
              }`}
            >
              বাংলা
            </button>
          </div>

          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#7545A6] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#48266D] hover:-translate-y-0.5 hover:shadow-md whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7545A6] focus-visible:ring-offset-2"
          >
            <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t('Book an Appointment', 'অ্যাপয়েন্টমেন্ট নিন')}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              mobileOpen
                ? t('Close navigation menu', 'মেনু বন্ধ করুন')
                : t('Open navigation menu', 'মেনু খুলুন')
            }
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#ECE8F0] bg-white text-[#20202B] hover:bg-[#FAF9FC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7545A6]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-t border-[#ECE8F0] bg-white shadow-lg"
          >
            <div className="mx-auto max-w-[1200px] px-4 py-4 space-y-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F1EAF8] text-[#48266D] font-semibold'
                        : 'text-[#20202B] hover:bg-[#FAF9FC]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                </NavLink>
              ))}
              <div className="pt-3 mt-3 border-t border-[#ECE8F0] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#7545A6] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#48266D] transition-colors"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  <span>{t('Book an Appointment', 'অ্যাপয়েন্টমেন্ট নিন')}</span>
                </Link>
                <a
                  href={buildWhatsAppAppointmentLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg border border-[#ECE8F0] bg-[#FAF9FC] px-4 py-2.5 text-sm font-semibold text-[#48266D] hover:bg-[#F1EAF8] transition-colors"
                >
                  {t('WhatsApp Consultation', 'হোয়াটসঅ্যাপ পরামর্শ')}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import { Link } from 'react-router-dom';
import { Phone, MessageCircle, MapPin, Clock } from 'lucide-react';
import {
  buildWhatsAppAppointmentLink,
  getChambers,
  getDoctorProfile,
} from '../data/doctorProfile';
import { FacebookIcon } from './SocialIcons';
import { useLanguage } from '../context/LanguageContext';

export function Footer() {
  const { language, t } = useLanguage();
  const profile = getDoctorProfile(language);
  const chambers = getChambers(language);

  const quickLinks = [
    { label: t('Home', 'হোম'), to: '/' },
    { label: t('About', 'পরিচিতি'), to: '/about' },
    { label: t('Treatments', 'চিকিৎসা সেবা'), to: '/treatments' },
    { label: t('Experience', 'অভিজ্ঞতা'), to: '/experience' },
    { label: t('Blogs', 'ব্লগ'), to: '/blogs' },
    { label: t('Contact', 'যোগাযোগ'), to: '/contact' },
  ];

  return (
    <footer className="bg-gradient-to-b from-[#3A1E59] to-[#26123D] text-white border-t border-[#48266D]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <h2 className="font-display text-xl font-bold tracking-tight text-white">
                {profile.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#E8DDF2]">
                {profile.positionTitle}
              </p>
              <p className="text-sm text-[#D6C7E8]">
                {profile.shortRole}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-[#D9D2E3] max-w-sm">
              {t(
                'Dedicated to providing professional surgical care with expertise, compassion and commitment.',
                'দক্ষতা, আন্তরিকতা ও দায়িত্বশীলতার সাথে মানসম্মত সার্জিক্যাল চিকিৎসাসেবা প্রদানে প্রতিশ্রুতিবদ্ধ।'
              )}
            </p>
            <p className="text-xs text-[#C7A45C] font-medium tracking-wide">
              {profile.institution}
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#E8DDF2]">
              {t('Quick Links', 'গুরুত্বপূর্ণ লিংক')}
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#D9D2E3] hover:text-white transition-colors inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Chamber Hours Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#E8DDF2]">
              {t('Chambers in Dhaka', 'ঢাকায় চেম্বারসমূহ')}
            </h3>
            <div className="space-y-4">
              {chambers.map((chamber) => (
                <div key={chamber.id} className="space-y-1">
                  <p className="text-sm font-semibold text-white">{chamber.name}</p>
                  <p className="text-xs text-[#D9D2E3] flex items-start gap-1.5">
                    <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#C7A45C]" aria-hidden="true" />
                    <span>{chamber.area}</span>
                  </p>
                  <p className="text-xs text-[#D9D2E3] flex items-center gap-1.5 tabular-nums">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[#C7A45C]" aria-hidden="true" />
                    <span>
                      {chamber.days} · {chamber.hours}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact & Social Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#E8DDF2]">
              {t('Appointment & Contact', 'অ্যাপয়েন্টমেন্ট ও যোগাযোগ')}
            </h3>
            <div className="space-y-3">
              <a
                href={buildWhatsAppAppointmentLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-white hover:text-[#E8DDF2] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#C7A45C] shrink-0" aria-hidden="true" />
                <span className="tabular-nums">
                  {t('WhatsApp', 'হোয়াটসঅ্যাপ')}: {profile.whatsappDisplay}
                </span>
              </a>
              <a
                href={`tel:${profile.whatsappTel}`}
                className="flex items-center gap-2.5 text-sm text-[#D9D2E3] hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4 text-[#C7A45C] shrink-0" aria-hidden="true" />
                <span className="tabular-nums">
                  {t('Call', 'কল')}: {profile.whatsappDisplay}
                </span>
              </a>
              <div className="pt-1">
                <a
                  href={profile.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t(
                    'Dr. M. Reazul Alam Facebook Profile',
                    'ডা. এম. রিয়াজুল আলম ফেসবুক প্রোফাইল'
                  )}
                  title={t('Facebook', 'ফেসবুক')}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white hover:bg-[#1877F2] hover:border-[#1877F2] transition-colors"
                >
                  <FacebookIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#C9C0D6]">
          <p>
            © 2026 {profile.name}. {t('All Rights Reserved.', 'সর্বস্বত্ব সংরক্ষিত।')}
          </p>
          <p>
            {t('Built by ', 'নির্মাতা: ')}
            <span className="font-semibold text-white">Hashtore</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

import { Phone } from 'lucide-react';
import { DOCTOR_PROFILE, buildWhatsAppAppointmentLink } from '../data/doctorProfile';
import { WhatsAppIcon } from './SocialIcons';
import { useLanguage } from '../context/LanguageContext';

export function FloatingWhatsApp() {
  const { t } = useLanguage();

  return (
    <>
      {/* Desktop floating WhatsApp icon-only button */}
      <a
        href={buildWhatsAppAppointmentLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('WhatsApp Appointment', 'হোয়াটসঅ্যাপ অ্যাপয়েন্টমেন্ট')}
        title={t('WhatsApp Appointment', 'হোয়াটসঅ্যাপ অ্যাপয়েন্টমেন্ট')}
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_rgba(37,211,102,0.34)] transition-all duration-200 hover:bg-[#1EBE5D] hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(37,211,102,0.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
      >
        <WhatsAppIcon className="h-6 w-6" />
      </a>

      {/* Compact mobile-friendly bottom appointment bar (44px height; respects 15% mobile sticky cap) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 h-11 bg-white/95 backdrop-blur-md border-t border-[#ECE8F0] px-3 flex items-center gap-2 shadow-[0_-4px_20px_rgba(32,32,43,0.06)]">
        <a
          href={`tel:${DOCTOR_PROFILE.whatsappTel}`}
          className="flex-1 inline-flex h-8 items-center justify-center gap-1.5 rounded-md border border-[#ECE8F0] bg-[#FAF9FC] text-xs font-semibold text-[#48266D] hover:bg-[#F1EAF8] transition-colors whitespace-nowrap"
        >
          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t('Call Chamber', 'চেম্বারে কল করুন')}</span>
        </a>
        <a
          href={buildWhatsAppAppointmentLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t('WhatsApp Appointment', 'হোয়াটসঅ্যাপ অ্যাপয়েন্টমেন্ট')}
          className="inline-flex h-8 w-11 items-center justify-center rounded-md bg-[#25D366] text-white hover:bg-[#1EBE5D] transition-colors shrink-0"
        >
          <WhatsAppIcon className="h-4 w-4" />
        </a>
      </div>
    </>
  );
}

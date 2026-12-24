import { Link } from 'react-router-dom';
import { MessageCircle, CalendarCheck } from 'lucide-react';
import { buildWhatsAppAppointmentLink } from '../data/doctorProfile';
import { useLanguage } from '../context/LanguageContext';

interface AppointmentBannerProps {
  heading?: string;
  description?: string;
}

export function AppointmentBanner({
  heading,
  description,
}: AppointmentBannerProps) {
  const { t } = useLanguage();

  const resolvedHeading =
    heading ??
    t(
      'Your Health Deserves Expert Attention.',
      'আপনার সুস্থতা সঠিক ও বিশেষজ্ঞ যত্নের দাবিদার।'
    );

  const resolvedDescription =
    description ??
    t(
      'Take the next step toward informed surgical care. Contact the chamber to arrange a consultation with Dr. M. Reazul Alam.',
      'সঠিক সার্জিক্যাল পরামর্শ ও চিকিৎসার জন্য আজই পদক্ষেপ নিন। ডা. এম. রিয়াজুল আলমের সাথে পরামর্শের জন্য চেম্বারে যোগাযোগ করুন।'
    );

  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#48266D] via-[#5B3188] to-[#7545A6] px-6 py-12 sm:px-12 sm:py-16 text-white shadow-[0_24px_60px_rgba(72,38,109,0.2)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#C7A45C]/15 blur-3xl"
          />

          <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#E8DDF2]">
                {t('Chamber Consultation · Dhaka', 'চেম্বার পরামর্শ · ঢাকা')}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance">
                {resolvedHeading}
              </h2>
              <p className="text-base leading-relaxed text-[#EDE6F5]">
                {resolvedDescription}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
              <a
                href={buildWhatsAppAppointmentLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#48266D] shadow-sm transition-all duration-200 hover:bg-[#FAF9FC] hover:-translate-y-0.5 hover:shadow-md whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 text-[#7545A6]" aria-hidden="true" />
                <span>
                  {t('Book an Appointment via WhatsApp', 'হোয়াটসঅ্যাপে অ্যাপয়েন্টমেন্ট নিন')}
                </span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-white/20 whitespace-nowrap"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>{t('Chamber Timings', 'চেম্বারের সময়সূচি')}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

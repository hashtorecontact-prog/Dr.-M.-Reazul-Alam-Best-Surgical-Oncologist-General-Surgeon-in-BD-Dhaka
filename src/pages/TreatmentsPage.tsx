import { motion } from 'motion/react';
import { CheckCircle2, Info, MessageCircle } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { TreatmentIcon } from '../components/TreatmentIcon';
import { AppointmentBanner } from '../components/AppointmentBanner';
import { getMedicalDisclaimer, getTreatments } from '../data/treatments';
import { buildWhatsAppAppointmentLink } from '../data/doctorProfile';
import { useLanguage } from '../context/LanguageContext';

export function TreatmentsPage() {
  const { language, t } = useLanguage();
  const treatments = getTreatments(language);
  const disclaimer = getMedicalDisclaimer(language);

  return (
    <>
      <SeoHead
        title={t(
          'Best Cancer, Breast, GI & Laparoscopic Surgery in Dhaka, Bangladesh | Dr. M. Reazul Alam',
          'ক্যান্সার, স্তন, পরিপাকতন্ত্র ও ল্যাপারোস্কোপিক সার্জারি সেবা, ঢাকা | ডা. এম. রিয়াজুল আলম'
        )}
        description={t(
          'Specialized cancer surgery, gastrointestinal, breast, hepatobiliary, soft tissue, endolaparoscopic, and general surgery by Dr. M. Reazul Alam in Dhaka, Bangladesh.',
          'ডা. এম. রিয়াজুল আলমের ক্যান্সার সার্জারি, পরিপাকতন্ত্র, স্তন, হেপাটোবিলিয়ারি, সফট টিস্যু, এন্ডোল্যাপারোস্কোপিক ও জেনারেল সার্জারি সেবা সম্পর্কে জানুন।'
        )}
        keywords="Best Cancer Surgeon in Dhaka, Best Breast Cancer Surgeon in Dhaka, Best Gastrointestinal Cancer Surgeon in Bangladesh, Best Laparoscopic Surgeon in Dhaka, Surgical Oncology Bangladesh, Dr. M. Reazul Alam"
        jsonLd={{
          '@type': 'ItemList',
          name: 'Surgical Oncology & General Surgery Treatments in Dhaka, Bangladesh',
          itemListElement: treatments.map((item, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: item.title,
            description: item.shortDescription,
          })),
        }}
      />

      {/* Page Header */}
      <section className="bg-gradient-to-b from-[#FAF9FC] to-white pt-12 pb-10 lg:pt-16 lg:pb-14 border-b border-[#ECE8F0]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl space-y-3"
          >
            <p className="text-xs font-semibold tracking-[0.14em] text-[#7545A6]">
              {t('Specialized Surgical Care', 'বিশেষায়িত সার্জিক্যাল সেবা')}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#20202B] text-balance">
              {t(
                'Surgical Treatments & Areas of Expertise',
                'সার্জিক্যাল চিকিৎসা ও বিশেষজ্ঞ সেবাসমূহ'
              )}
            </h1>
            <p className="text-base sm:text-lg text-[#6B6874] leading-relaxed">
              {t(
                'Specialized surgical care supported by professional training and clinical experience.',
                'উচ্চতর পেশাগত প্রশিক্ষণ ও দীর্ঘ ক্লিনিক্যাল অভিজ্ঞতায় সমৃদ্ধ বিশেষায়িত সার্জিক্যাল চিকিৎসাসেবা।'
              )}
            </p>
          </motion.div>

          {/* Quick-Jump Specialty Navigation */}
          <nav
            aria-label={t('Treatment specialties quick index', 'চিকিৎসা বিভাগ সূচি')}
            className="mt-8 flex flex-wrap gap-2"
          >
            {treatments.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="rounded-lg border border-[#ECE8F0] bg-white px-3.5 py-2 text-xs sm:text-sm font-medium text-[#48266D] hover:bg-[#F1EAF8] hover:border-[#7545A6]/40 transition-colors whitespace-nowrap"
              >
                {item.number}. {item.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Treatment Sections */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-8">
          {treatments.map((treatment, index) => (
            <motion.article
              key={treatment.id}
              id={treatment.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}
              className="scroll-mt-24 rounded-2xl border border-[#ECE8F0] bg-[#FAF9FC] p-6 sm:p-9 transition-colors hover:border-[#E8DDF2]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F1EAF8] text-[#7545A6]">
                      <TreatmentIcon name={treatment.iconName} className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-[#7545A6] tabular-nums">
                        {t('Specialty', 'বিভাগ')} {treatment.number}
                      </span>
                      <h2 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[#20202B]">
                        {treatment.title}
                      </h2>
                    </div>
                  </div>

                  <p className="text-base leading-relaxed text-[#6B6874]">
                    {treatment.fullDescription}
                  </p>

                  <div className="pt-2">
                    <a
                      href={buildWhatsAppAppointmentLink(
                        `Hello, I would like to request a consultation regarding ${treatment.title} with Dr. M. Reazul Alam.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#7545A6] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:bg-[#48266D] hover:-translate-y-0.5 whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>{t('Consult via WhatsApp', 'হোয়াটসঅ্যাপে পরামর্শ নিন')}</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-xl border border-[#ECE8F0] bg-white p-5 sm:p-6">
                  <h3 className="font-display text-sm font-bold text-[#20202B] mb-3.5">
                    {t('Clinical Focus Areas', 'প্রধান চিকিৎসা ক্ষেত্রসমূহ')}
                  </h3>
                  <ul className="space-y-2.5">
                    {treatment.procedures.map((proc) => (
                      <li
                        key={proc}
                        className="flex items-start gap-2.5 text-sm text-[#20202B]"
                      >
                        <CheckCircle2
                          className="h-4 w-4 text-[#7545A6] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{proc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}

          {/* Medical Disclaimer */}
          <div className="mt-10 rounded-2xl border border-[#E8DDF2] bg-[#F1EAF8]/60 p-6 flex items-start gap-3.5">
            <Info className="h-5 w-5 text-[#48266D] mt-0.5 shrink-0" aria-hidden="true" />
            <div className="space-y-1">
              <p className="font-display text-sm font-bold text-[#48266D]">
                {t('Medical Educational Notice', 'চিকিৎসা বিষয়ক সতর্কতা')}
              </p>
              <p className="text-sm leading-relaxed text-[#20202B]/85">
                {disclaimer}
              </p>
            </div>
          </div>
        </div>
      </section>

      <AppointmentBanner />
    </>
  );
}

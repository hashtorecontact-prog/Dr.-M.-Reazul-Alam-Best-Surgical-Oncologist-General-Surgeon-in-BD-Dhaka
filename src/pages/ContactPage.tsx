import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  MapPin,
  Navigation,
  Phone,
  ShieldAlert,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { FacebookIcon, WhatsAppIcon } from '../components/SocialIcons';
import {
  buildGoogleMapsLink,
  buildWhatsAppAppointmentLink,
  CHAMBERS,
  DOCTOR_PROFILE,
  getChambers,
  getDoctorProfile,
} from '../data/doctorProfile';
import { useLanguage } from '../context/LanguageContext';

interface InquiryFormState {
  patientName: string;
  phoneNumber: string;
  preferredHospital: string;
  preferredDate: string;
  message: string;
}

export function ContactPage() {
  const { language, t } = useLanguage();
  const chambers = getChambers(language);
  const profile = getDoctorProfile(language);

  const [form, setForm] = useState<InquiryFormState>({
    patientName: '',
    phoneNumber: '',
    preferredHospital: CHAMBERS[0].name,
    preferredDate: '',
    message: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const name = form.patientName.trim();
    const phone = form.phoneNumber.trim();

    if (name.length < 2) {
      setError(
        t(
          'Please enter the patient’s full name.',
          'অনুগ্রহ করে রোগীর পূর্ণ নাম লিখুন।'
        )
      );
      return;
    }

    const digitsOnly = phone.replace(/[^\d+]/g, '');
    if (digitsOnly.length < 8) {
      setError(
        t(
          'Please enter a valid contact phone number.',
          'অনুগ্রহ করে একটি সঠিক মোবাইল/ফোন নম্বর দিন।'
        )
      );
      return;
    }

    const summaryLines = [
      `Appointment Inquiry for ${DOCTOR_PROFILE.name}`,
      `Patient Name: ${name}`,
      `Phone Number: ${phone}`,
      `Preferred Chamber: ${form.preferredHospital}`,
      form.preferredDate ? `Preferred Date: ${form.preferredDate}` : null,
      form.message.trim() ? `Note: ${form.message.trim()}` : null,
    ].filter(Boolean);

    const url = buildWhatsAppAppointmentLink(summaryLines.join('\n'));
    setPreparedWhatsAppUrl(url);
  };

  return (
    <>
      <SeoHead
        title={t(
          'Book Appointment | Best Surgical Oncologist in Dhaka, Bangladesh — Dhanmondi & Shyamoli',
          'যোগাযোগ ও অ্যাপয়েন্টমেন্ট | ডা. এম. রিয়াজুল আলম — ধানমন্ডি ও শ্যামলী, ঢাকা'
        )}
        description={t(
          'Book an appointment with Dr. M. Reazul Alam at Al-Manar Hospital (Dhanmondi) or Janoseba Hospital (Shyamoli), Dhaka — leading surgical oncologist in Bangladesh.',
          'ঢাকার আল-মানার হাসপাতাল (ধানমন্ডি) বা জনসেবা হাসপাতাল অ্যান্ড ডায়াগনস্টিক সেন্টারে (শ্যামলী) ডা. এম. রিয়াজুল আলমের সিরিয়াল নিতে যোগাযোগ করুন। হোয়াটসঅ্যাপ +880 1511-753639।'
        )}
        keywords="Best Surgical Oncologist in Dhaka, Best Cancer Surgeon in Dhanmondi, Cancer Specialist in Shyamoli Dhaka, Best General Surgeon in Bangladesh, Al-Manar Hospital Dr Reazul Alam, Janoseba Hospital"
        jsonLd={{
          '@type': 'ContactPage',
          name: 'Consultation Chambers in Dhaka — Dr. M. Reazul Alam',
          inLanguage: language === 'bn' ? 'bn' : 'en',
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
              {t('Dhaka Consultation Chambers', 'ঢাকা কনসালটেশন চেম্বারসমূহ')}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#20202B] text-balance">
              {t('Contact & Consultation', 'যোগাযোগ ও পরামর্শ')}
            </h1>
            <p className="text-base sm:text-lg text-[#6B6874] leading-relaxed">
              {t(
                'Connect with the chamber to arrange your consultation.',
                'আপনার পরামর্শ বা সিরিয়ালের সময় নির্ধারণ করতে চেম্বারের সাথে যোগাযোগ করুন।'
              )}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Chamber Cards & Quick Contact */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Two Chamber Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {chambers.map((chamber, idx) => (
              <motion.article
                key={chamber.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="flex flex-col justify-between rounded-2xl border border-[#E2D4F0] bg-gradient-to-br from-white via-[#FAF6FE] to-[#F1EAF8] p-7 sm:p-8 space-y-6 shadow-[0_14px_34px_rgba(72,38,109,0.06)] transition-all duration-200 hover:border-[#7545A6]/45 hover:shadow-[0_18px_40px_rgba(72,38,109,0.10)]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold tracking-[0.12em] text-[#7545A6]">
                      {t(`Chamber ${idx + 1}`, `চেম্বার ${idx + 1}`)} · {chamber.area}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl font-bold text-[#48266D]">
                    {chamber.name}
                  </h2>

                  <div className="space-y-3 pt-1 text-sm sm:text-base text-[#20202B]">
                    <div className="flex items-start gap-3">
                      <MapPin
                        className="h-5 w-5 text-[#7545A6] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed text-[#5A5568]">
                        {chamber.address}
                      </span>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock
                        className="h-5 w-5 text-[#7545A6] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <div className="tabular-nums">
                        <p className="font-semibold text-[#20202B]">
                          {chamber.days}
                        </p>
                        <p className="text-sm text-[#6B6874]">{chamber.hours}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#E2D4F0] flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppAppointmentLink(
                      `Hello, I would like to book an appointment at ${CHAMBERS[idx].name} with Dr. M. Reazul Alam.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[#1EBE5D] transition-colors whitespace-nowrap"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>{t('WhatsApp Appointment', 'হোয়াটসঅ্যাপ অ্যাপয়েন্টমেন্ট')}</span>
                  </a>

                  <a
                    href={buildGoogleMapsLink(chamber.mapsQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D7C6EB] bg-white/90 px-4 py-2.5 text-sm font-semibold text-[#48266D] hover:bg-white hover:border-[#7545A6]/50 transition-colors whitespace-nowrap"
                  >
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    <span>{t('Get Directions', 'লোকেশন ম্যাপ')}</span>
                  </a>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Direct Appointment Channels + Inquiry Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Direct Contact Panel */}
            <div className="lg:col-span-5 space-y-6 rounded-2xl border border-[#5B3188] bg-gradient-to-br from-[#48266D] via-[#5B3188] to-[#7545A6] p-7 sm:p-8 text-white shadow-[0_20px_48px_rgba(72,38,109,0.18)]">
              <div className="space-y-2">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#E8DDF2]">
                  {t('Appointment Desk', 'অ্যাপয়েন্টমেন্ট ডেস্ক')}
                </p>
                <h2 className="font-display text-2xl font-bold text-white">
                  {t('Direct Appointment Channels', 'সরাসরি যোগাযোগ মাধ্যম')}
                </h2>
                <p className="text-sm leading-relaxed text-[#EDE6F5]">
                  {t(
                    'For serial booking and consultation schedule confirmation, please reach the appointment desk directly by WhatsApp or phone.',
                    'সিরিয়াল বুকিং ও চেম্বারের সময়সূচি নিশ্চিত করতে সরাসরি হোয়াটসঅ্যাপ বা ফোনে যোগাযোগ করুন।'
                  )}
                </p>
              </div>

              <div className="space-y-3 pt-1">
                <div className="rounded-xl border border-white/15 bg-white/10 p-4">
                  <p className="text-xs font-medium text-[#E8DDF2]">
                    {t('WhatsApp / Appointment Number', 'হোয়াটসঅ্যাপ / সিরিয়াল নম্বর')}
                  </p>
                  <p className="mt-1 font-display text-xl font-bold text-white tabular-nums">
                    {profile.whatsappDisplay}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                  <a
                    href={buildWhatsAppAppointmentLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-xs hover:bg-[#1EBE5D] transition-colors"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>{t('WhatsApp Appointment', 'হোয়াটসঅ্যাপ অ্যাপয়েন্টমেন্ট')}</span>
                  </a>

                  <a
                    href={`tel:${profile.whatsappTel}`}
                    className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/25 bg-white px-5 py-3 text-sm font-semibold text-[#48266D] hover:bg-[#FAF9FC] transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#7545A6]" aria-hidden="true" />
                    <span>
                      {t('Call Now', 'এখনই কল করুন')} ({profile.whatsappDisplay})
                    </span>
                  </a>

                  <a
                    href={profile.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                  >
                    <FacebookIcon className="h-4 w-4" />
                    <span>{t('Facebook', 'ফেসবুক')}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Appointment Inquiry Form (WhatsApp-based submission) */}
            <div className="lg:col-span-7 rounded-2xl border border-[#ECE8F0] bg-white p-7 sm:p-9 shadow-[0_8px_30px_rgba(32,32,43,0.03)]">
              <div className="space-y-2 mb-6">
                <h2 className="font-display text-2xl font-bold text-[#20202B]">
                  {t('Prepare an Appointment Inquiry', 'অ্যাপয়েন্টমেন্ট তথ্য পাঠান')}
                </h2>
                <p className="text-sm text-[#6B6874]">
                  {t(
                    'Complete the brief details below to generate a pre-filled WhatsApp inquiry directly to the chamber desk.',
                    'নিচের সংক্ষিপ্ত তথ্যগুলো পূরণ করে সরাসরি চেম্বারের হোয়াটসঅ্যাপ নম্বরে সিরিয়ালের বার্তা পাঠান।'
                  )}
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="patientName"
                      className="block text-sm font-semibold text-[#20202B]"
                    >
                      {t('Patient Name', 'রোগীর নাম')} <span className="text-[#7545A6]">*</span>
                    </label>
                    <input
                      id="patientName"
                      type="text"
                      required
                      value={form.patientName}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          patientName: e.target.value,
                        }))
                      }
                      placeholder={t('Full name of patient', 'রোগীর পূর্ণ নাম')}
                      className="w-full rounded-xl border border-[#ECE8F0] bg-[#FAF9FC] px-4 py-2.5 text-sm text-[#20202B] placeholder:text-[#6B6874] focus:bg-white focus:border-[#7545A6] focus:outline-none focus:ring-2 focus:ring-[#7545A6]/20"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="phoneNumber"
                      className="block text-sm font-semibold text-[#20202B]"
                    >
                      {t('Phone Number', 'মোবাইল নম্বর')} <span className="text-[#7545A6]">*</span>
                    </label>
                    <input
                      id="phoneNumber"
                      type="tel"
                      required
                      value={form.phoneNumber}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          phoneNumber: e.target.value,
                        }))
                      }
                      placeholder="+880 1XXX-XXXXXX"
                      className="w-full rounded-xl border border-[#ECE8F0] bg-[#FAF9FC] px-4 py-2.5 text-sm text-[#20202B] placeholder:text-[#6B6874] focus:bg-white focus:border-[#7545A6] focus:outline-none focus:ring-2 focus:ring-[#7545A6]/20 tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="preferredHospital"
                      className="block text-sm font-semibold text-[#20202B]"
                    >
                      {t('Preferred Hospital', 'পছন্দের চেম্বার / হাসপাতাল')}
                    </label>
                    <select
                      id="preferredHospital"
                      value={form.preferredHospital}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          preferredHospital: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-[#ECE8F0] bg-[#FAF9FC] px-4 py-2.5 text-sm text-[#20202B] focus:bg-white focus:border-[#7545A6] focus:outline-none focus:ring-2 focus:ring-[#7545A6]/20"
                    >
                      {chambers.map((chamber, index) => (
                        <option key={chamber.id} value={CHAMBERS[index].name}>
                          {chamber.name} ({chamber.hours})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="preferredDate"
                      className="block text-sm font-semibold text-[#20202B]"
                    >
                      {t('Preferred Consultation Date', 'পছন্দের তারিখ')}
                    </label>
                    <input
                      id="preferredDate"
                      type="date"
                      value={form.preferredDate}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          preferredDate: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-[#ECE8F0] bg-[#FAF9FC] px-4 py-2.5 text-sm text-[#20202B] focus:bg-white focus:border-[#7545A6] focus:outline-none focus:ring-2 focus:ring-[#7545A6]/20 tabular-nums"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-[#20202B]"
                  >
                    {t(
                      'Message (Brief Reason for Consultation)',
                      'সংক্ষিপ্ত বার্তা (পরামর্শের কারণ)'
                    )}
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder={t(
                      'Briefly mention preferred consultation time or general question...',
                      'পছন্দের সময় বা সাধারণ কোনো প্রশ্ন থাকলে সংক্ষেপে লিখুন...'
                    )}
                    className="w-full rounded-xl border border-[#ECE8F0] bg-[#FAF9FC] px-4 py-2.5 text-sm text-[#20202B] placeholder:text-[#6B6874] focus:bg-white focus:border-[#7545A6] focus:outline-none focus:ring-2 focus:ring-[#7545A6]/20"
                  />
                </div>

                {/* Privacy Notice */}
                <div className="rounded-xl border border-[#ECE8F0] bg-[#FAF9FC] p-3.5 flex items-start gap-2.5 text-xs text-[#6B6874] leading-relaxed">
                  <ShieldAlert
                    className="h-4 w-4 text-[#7545A6] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-[#20202B]">
                      {t('Privacy Notice:', 'গোপনীয়তা নির্দেশিকা:')}
                    </strong>{' '}
                    {t(
                      'Please do not submit sensitive medical records, biopsy reports, or detailed personal health histories through this online form. Bring printed reports directly to your in-person consultation.',
                      'অনুগ্রহ করে এই অনলাইন ফর্মে সংবেদনশীল মেডিকেল রেকর্ড, বায়োপসি রিপোর্ট বা বিস্তারিত ব্যক্তিগত চিকিৎসা ইতিহাস দেবেন না। সরাসরি সাক্ষাতের সময় মূল রিপোর্ট সাথে নিয়ে আসুন।'
                    )}
                  </span>
                </div>

                {/* Validation Error */}
                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 p-3.5 flex items-center gap-2.5 text-sm text-red-800"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{error}</span>
                  </div>
                )}

                {/* WhatsApp Submission Confirmation */}
                {preparedWhatsAppUrl && (
                  <div
                    role="status"
                    className="rounded-xl border border-[#25D366]/35 bg-[#25D366]/10 p-4 space-y-3"
                  >
                    <div className="flex items-start gap-2.5 text-sm text-[#20202B]">
                      <CheckCircle2
                        className="h-5 w-5 text-[#128C7E] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold">
                          {t(
                            'Your appointment inquiry is ready to send via WhatsApp.',
                            'আপনার অ্যাপয়েন্টমেন্ট বার্তাটি হোয়াটসঅ্যাপে পাঠানোর জন্য প্রস্তুত।'
                          )}
                        </p>
                        <p className="text-xs text-[#6B6874] mt-0.5">
                          {t(
                            'This website does not store form data on a server. Click the button below to open WhatsApp and send your details directly to the chamber desk.',
                            'এই ওয়েবসাইট সার্ভারে কোনো তথ্য সংরক্ষণ করে না। নিচের বাটনে ক্লিক করে হোয়াটসঅ্যাপের মাধ্যমে সরাসরি চেম্বারে তথ্য পাঠান।'
                          )}
                        </p>
                      </div>
                    </div>
                    <a
                      href={preparedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1EBE5D] transition-colors"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>{t('WhatsApp Appointment', 'হোয়াটসঅ্যাপ অ্যাপয়েন্টমেন্ট')}</span>
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#1EBE5D] hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>{t('Send Appointment Inquiry', 'অ্যাপয়েন্টমেন্ট তথ্য পাঠান')}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

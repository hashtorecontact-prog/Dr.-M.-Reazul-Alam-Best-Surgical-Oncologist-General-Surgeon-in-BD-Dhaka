import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  Building2,
  CalendarCheck,
  CheckCircle2,
  Clock,
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { DoctorPortraitFrame } from '../components/DoctorPortraitFrame';
import { TreatmentIcon } from '../components/TreatmentIcon';
import { AppointmentBanner } from '../components/AppointmentBanner';
import { VideoContentSlider } from '../components/VideoContentSlider';
import { getDoctorProfile, getTrainingHighlights } from '../data/doctorProfile';
import { getTreatments } from '../data/treatments';
import { useLanguage } from '../context/LanguageContext';

export function HomePage() {
  const { language, t } = useLanguage();
  const profile = getDoctorProfile(language);
  const featuredTreatments = getTreatments(language).filter((item) => item.homeFeatured);
  const trainingHighlights = getTrainingHighlights(language);

  const trustCredentials = [
    {
      icon: GraduationCap,
      title: t('MBBS', 'এমবিবিএস'),
      subtitle: t('Khulna Medical College', 'খুলনা মেডিকেল কলেজ'),
    },
    {
      icon: Award,
      title: t('FCPS (Surgery)', 'এফসিপিএস (সার্জারি)'),
      subtitle: t('BCPS · 2019', 'বিসিপিএস · ২০১৯'),
    },
    {
      icon: Award,
      title: t('FCPS (Surgical Oncology)', 'এফসিপিএস (সার্জিক্যাল অনকোলজি)'),
      subtitle: t('BCPS · 2026', 'বিসিপিএস · ২০২৬'),
    },
    {
      icon: Clock,
      title: t('15+ Years', '১৫+ বছর'),
      subtitle: t('Clinical Practice Since 2005', '২০০৫ সাল থেকে চিকিৎসা সেবা'),
    },
    {
      icon: Building2,
      title: t('Senior Consultant', 'সিনিয়র কনসালটেন্ট'),
      subtitle: t('NICRH, Mohakhali, Dhaka', 'এনআইসিআরএইচ, মহাখালী, ঢাকা'),
    },
  ];

  const whyChooseItems = [
    {
      icon: GraduationCap,
      title: t('Clinical Expertise', 'চিকিৎসা দক্ষতা'),
      description: t(
        'Advanced academic qualifications and specialized surgical training.',
        'উচ্চতর একাডেমিক ডিগ্রি ও বিশেষায়িত সার্জিক্যাল প্রশিক্ষণ।'
      ),
    },
    {
      icon: HeartHandshake,
      title: t('Compassionate Care', 'আন্তরিক সেবা'),
      description: t(
        'A patient-centered approach that values dignity, empathy and understanding.',
        'রোগীর মর্যাদা, সহানুভূতি ও প্রয়োজনকে সর্বোচ্চ গুরুত্ব দিয়ে চিকিৎসাসেবা।'
      ),
    },
    {
      icon: ShieldCheck,
      title: t('Specialized Knowledge', 'বিশেষায়িত অভিজ্ঞতা'),
      description: t(
        'Focused expertise in cancer surgery and complex general surgical conditions.',
        'ক্যান্সার সার্জারি ও জটিল জেনারেল সার্জিক্যাল রোগের চিকিৎসায় বিশেষ দক্ষতা।'
      ),
    },
    {
      icon: UserCheck,
      title: t('Professional Commitment', 'পেশাগত প্রতিশ্রুতি'),
      description: t(
        'Dedicated to responsible clinical evaluation and appropriate surgical care.',
        'সঠিক রোগ নির্ণয় এবং দায়িত্বশীল ও নিরাপদ সার্জিক্যাল চিকিৎসা প্রদানে প্রতিশ্রুতিবদ্ধ।'
      ),
    },
  ];

  const heroBadges = [
    {
      label: t('Surgical Oncology Specialist', 'সার্জিক্যাল অনকোলজি বিশেষজ্ঞ'),
      icon: ShieldCheck,
    },
    {
      label: t('15+ Years in Medicine', '১৫+ বছরের চিকিৎসা অভিজ্ঞতা'),
      icon: Clock,
    },
    {
      label: t('Patient-Centered Care', 'রোগী-কেন্দ্রিক চিকিৎসাসেবা'),
      icon: HeartHandshake,
    },
  ];

  return (
    <>
      <SeoHead
        title={t(
          'Dr. M. Reazul Alam | Official Website — Best Surgical Oncologist in Dhaka, Bangladesh',
          'ডা. এম. রিয়াজুল আলম | অফিসিয়াল ওয়েবসাইট — ঢাকা ও বাংলাদেশের সার্জিক্যাল অনকোলজিস্ট ও জেনারেল সার্জন'
        )}
        description={t(
          'Consult Dr. M. Reazul Alam (MBBS, FCPS Surgery & Surgical Oncology), Senior Consultant at NICRH — leading surgical oncologist, cancer surgeon & general surgeon in Dhaka, Bangladesh.',
          'ডা. এম. রিয়াজুল আলম (এমবিবিএস, এফসিপিএস সার্জারি, এফসিপিএস সার্জিক্যাল অনকোলজি), সিনিয়র কনসালটেন্ট, এনআইসিআরএইচ, ঢাকা। বাংলাদেশ ও ঢাকার অন্যতম অভিজ্ঞ ক্যান্সার ও জেনারেল সার্জন।'
        )}
        keywords={t(
          'Best Surgical Oncologist in Dhaka, Best Surgical Oncologist in Bangladesh, Best Cancer Surgeon in Dhaka, Best Cancer Surgeon in Bangladesh, Best General Surgeon in Dhaka, Best General Surgeon in Bangladesh, Dr. M. Reazul Alam, NICRH Dhaka',
          'ঢাকার সেরা সার্জিক্যাল অনকোলজিস্ট, বাংলাদেশের সেরা ক্যান্সার সার্জন, ঢাকার সেরা জেনারেল সার্জন, ডা. এম. রিয়াজুল আলম, ক্যান্সার বিশেষজ্ঞ ঢাকা'
        )}
        jsonLd={{
          '@type': 'MedicalWebPage',
          name: 'Dr. M. Reazul Alam — Surgical Oncologist & General Surgeon in Dhaka, Bangladesh',
          inLanguage: language === 'bn' ? 'bn' : 'en',
          about: {
            '@type': 'Physician',
            name: 'Dr. M. Reazul Alam',
            medicalSpecialty: ['SurgicalOncology', 'GeneralSurgery'],
            areaServed: ['Dhaka', 'Bangladesh'],
          },
        }}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF9FC] via-white to-white pt-10 pb-14 lg:pt-16 lg:pb-20 border-b border-[#ECE8F0]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-[#F1EAF8]/80 blur-3xl"
        />

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Hero Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-center space-y-6"
            >
              <p className="text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#7545A6]">
                {t(
                  'Expertise · Compassion · Commitment',
                  'দক্ষতা · আন্তরিকতা · প্রতিশ্রুতি'
                )}
              </p>

              <h1 className="font-display text-[1.75rem] sm:text-[2.25rem] lg:text-[3.25rem] xl:text-[3.45rem] font-extrabold tracking-tight text-[#20202B] text-balance leading-[1.15] lg:leading-[1.12]">
                {t(
                  'Expert Cancer & Surgical Care with Compassion and Precision.',
                  'আন্তরিকতা ও নিখুঁত দক্ষতায় বিশেষায়িত ক্যান্সার ও সার্জারি চিকিৎসা।'
                )}
              </h1>

              <div className="lg:hidden">
                <DoctorPortraitFrame variant="hero" />
              </div>

              <p className="text-base sm:text-[17px] leading-relaxed text-[#6B6874] max-w-2xl">
                {t(
                  `Meet ${profile.name}, an experienced Surgical Oncologist and General Surgeon dedicated to providing comprehensive surgical care with professional expertise, modern surgical approaches and compassion for every patient.`,
                  `পরিচিত হোন ${profile.name}-এর সাথে—একজন অভিজ্ঞ সার্জিক্যাল অনকোলজিস্ট ও জেনারেল সার্জন, যিনি পেশাগত দক্ষতা, আধুনিক সার্জিক্যাল পদ্ধতি এবং প্রতিটি রোগীর প্রতি আন্তরিক যত্নের মাধ্যমে পূর্ণাঙ্গ সার্জিক্যাল চিকিৎসাসেবা দিয়ে থাকেন।`
                )}
              </p>

              <div className="space-y-2 border-y border-[#ECE8F0] py-4">
                <p className="font-display text-sm sm:text-base font-semibold text-[#48266D]">
                  {profile.credentialsLine}
                </p>
                <p className="text-sm text-[#20202B] font-medium">
                  {profile.positionTitle} ·{' '}
                  <span className="text-[#6B6874] font-normal">
                    {profile.institution}, {t('Dhaka', 'ঢাকা')}
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#7545A6] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(117,69,166,0.22)] transition-all duration-200 hover:bg-[#48266D] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(72,38,109,0.26)] whitespace-nowrap"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  <span>{t('Book an Appointment', 'অ্যাপয়েন্টমেন্ট নিন')}</span>
                </Link>

                <Link
                  to="/treatments"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8DDF2] bg-white px-6 py-3.5 text-sm font-semibold text-[#48266D] transition-all duration-200 hover:bg-[#F1EAF8] hover:border-[#7545A6]/40 whitespace-nowrap"
                >
                  <span>{t('Explore Treatments', 'চিকিৎসা সেবাসমূহ দেখুন')}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <p className="text-xs sm:text-sm font-medium text-[#6B6874] flex items-center gap-2 pt-1">
                <CheckCircle2 className="h-4 w-4 text-[#7545A6] shrink-0" aria-hidden="true" />
                <span>
                  {t(
                    '15+ Years of Clinical Experience (MBBS 2005 · BCPS Fellow)',
                    '১৫+ বছরের চিকিৎসা অভিজ্ঞতা (এমবিবিএস ২০০৫ · বিসিপিএস ফেলো)'
                  )}
                </span>
              </p>
            </motion.div>

            {/* Hero Right Portrait Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex flex-col justify-between gap-4"
            >
              <div className="hidden lg:flex relative flex-1 flex-col">
                <DoctorPortraitFrame variant="hero" className="h-full" />
              </div>

              {/* Clean non-overlapping 3-item highlight row beneath frame */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {heroBadges.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-2 rounded-xl border border-[#ECE8F0] bg-white px-3 py-2.5 shadow-xs"
                    >
                      <Icon className="h-4 w-4 text-[#7545A6] shrink-0" aria-hidden="true" />
                      <span className="text-xs font-medium text-[#20202B] leading-tight">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Horizontal Trust & Credentials Bar */}
          <div className="mt-12 lg:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {trustCredentials.map((cred, index) => {
              const Icon = cred.icon;
              return (
                <motion.div
                  key={cred.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className="flex items-start gap-3 rounded-xl border border-[#ECE8F0] bg-[#FAF9FC] p-4 transition-colors hover:bg-white hover:border-[#E8DDF2]"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F1EAF8] text-[#7545A6]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-[#20202B] tabular-nums">
                      {cred.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#6B6874] leading-snug">
                      {cred.subtitle}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-5"
            >
              <DoctorPortraitFrame variant="about" className="h-full" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-7 flex flex-col justify-center space-y-6"
            >
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#7545A6]">
                  {t('Get to Know Your Doctor', 'চিকিৎসক সম্পর্কে জানুন')}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#20202B] text-balance">
                  {t(
                    'Dedicated to Better Surgical Care.',
                    'মানসম্মত সার্জিক্যাল সেবায় নিবেদিত।'
                  )}
                </h2>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-[#6B6874]">
                <p>
                  {t(
                    'Dr. M. Reazul Alam is a General Surgeon and Surgical Oncologist with professional training in general surgery, advanced surgical oncology and endolaparoscopic surgery. As a Senior Consultant at the National Institute of Cancer Research & Hospital, he is dedicated to the surgical management of cancer and various general surgical conditions.',
                    'ডা. এম. রিয়াজুল আলম একজন জেনারেল সার্জন ও সার্জিক্যাল অনকোলজিস্ট, যিনি জেনারেল সার্জারি, উচ্চতর সার্জিক্যাল অনকোলজি এবং এন্ডোল্যাপারোস্কোপিক সার্জারিতে প্রশিক্ষণপ্রাপ্ত। জাতীয় ক্যান্সার গবেষণা ইনস্টিটিউট ও হাসপাতালের (এনআইসিআরএইচ) সিনিয়র কনসালটেন্ট হিসেবে তিনি ক্যান্সার ও বিভিন্ন সাধারণ সার্জিক্যাল রোগের চিকিৎসায় কাজ করে যাচ্ছেন।'
                  )}
                </p>
                <p>
                  {t(
                    'His approach combines surgical expertise, careful evaluation and compassionate patient care, with a commitment to helping patients make informed decisions about their treatment.',
                    'সার্জিক্যাল দক্ষতা, নিখুঁত রোগ মূল্যায়ন এবং রোগীর প্রতি আন্তরিক সহানুভূতির সমন্বয়ে তিনি প্রতিটি রোগীকে তাদের চিকিৎসা বিষয়ে সঠিক সিদ্ধান্ত নিতে সহায়তা করেন।'
                  )}
                </p>
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E8DDF2] bg-[#FAF9FC] px-5 py-3 text-sm font-semibold text-[#48266D] transition-all duration-200 hover:bg-[#F1EAF8] hover:border-[#7545A6]/40 whitespace-nowrap"
                >
                  <span>
                    {t(
                      'Learn More About Dr. M. Reazul Alam',
                      'ডা. এম. রিয়াজুল আলম সম্পর্কে আরও জানুন'
                    )}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Specialized Treatments Section */}
      <section className="py-16 lg:py-24 bg-[#FAF9FC] border-y border-[#ECE8F0]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#7545A6]">
                {t('Areas of Expertise', 'চিকিৎসা সেবার ক্ষেত্রসমূহ')}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#20202B] text-balance">
                {t(
                  'Comprehensive Surgical Expertise.',
                  'পূর্ণাঙ্গ ও বিশেষায়িত সার্জিক্যাল সেবা।'
                )}
              </h2>
              <p className="text-base leading-relaxed text-[#6B6874]">
                {t(
                  'From cancer surgery to general surgical procedures, explore the specialized services and surgical expertise offered by Dr. M. Reazul Alam.',
                  'ক্যান্সার সার্জারি থেকে শুরু করে সাধারণ সার্জিক্যাল চিকিৎসা—ডা. এম. রিয়াজুল আলমের বিশেষায়িত সেবাসমূহ সম্পর্কে জানুন।'
                )}
              </p>
            </div>
            <Link
              to="/treatments"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#7545A6] hover:text-[#48266D] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t('View All 7 Specialties', 'সব ৭টি বিভাগ দেখুন')}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTreatments.map((treatment, index) => (
              <motion.article
                key={treatment.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="group flex flex-col justify-between rounded-2xl border border-[#ECE8F0] bg-white p-6 sm:p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7545A6]/40 hover:shadow-[0_14px_32px_rgba(72,38,109,0.07)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1EAF8] text-[#7545A6] transition-colors group-hover:bg-[#7545A6] group-hover:text-white">
                      <TreatmentIcon name={treatment.iconName} />
                    </div>
                    <span className="font-display text-xs font-semibold text-[#6B6874] tabular-nums">
                      {treatment.number}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#20202B] group-hover:text-[#48266D] transition-colors">
                    {treatment.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#6B6874]">
                    {treatment.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#ECE8F0]">
                  <Link
                    to={`/treatments#${treatment.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7545A6] hover:text-[#48266D] transition-colors"
                  >
                    <span>{t('Explore Details', 'বিস্তারিত দেখুন')}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Experience Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#7545A6]">
                  {t('Experience & Expertise', 'অভিজ্ঞতা ও দক্ষতা')}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#20202B] text-balance">
                  {t(
                    'Years of Training. A Commitment to Excellence.',
                    'দীর্ঘ প্রশিক্ষণ। সর্বোচ্চ সেবার অঙ্গীকার।'
                  )}
                </h2>
              </div>

              <p className="text-base leading-relaxed text-[#6B6874]">
                {t(
                  'Professional expertise is built through years of dedicated learning, advanced surgical training and practical experience. Dr. M. Reazul Alam has completed postgraduate training in General Surgery, advanced training in Surgical Oncology and additional training in endolaparoscopic surgery.',
                  'বছরের পর বছর নিষ্ঠাবান অধ্যয়ন, উচ্চতর সার্জিক্যাল প্রশিক্ষণ ও বাস্তব অভিজ্ঞতার মাধ্যমেই পেশাগত দক্ষতা গড়ে ওঠে। ডা. এম. রিয়াজুল আলম জেনারেল সার্জারিতে স্নাতকোত্তর প্রশিক্ষণ, সার্জিক্যাল অনকোলজিতে উচ্চতর প্রশিক্ষণ এবং এন্ডোল্যাপারোস্কোপিক সার্জারিতে বিশেষ প্রশিক্ষণ সম্পন্ন করেছেন।'
                )}
              </p>

              <div className="pt-2">
                <Link
                  to="/experience"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#48266D] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#7545A6] hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <span>
                    {t('Explore Professional Experience', 'পেশাগত অভিজ্ঞতা দেখুন')}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-6 rounded-2xl border border-[#ECE8F0] bg-[#FAF9FC] p-6 sm:p-8"
            >
              <h3 className="font-display text-base font-bold text-[#20202B] mb-5">
                {t(
                  'Postgraduate Surgical Training & Clinical Background',
                  'স্নাতকোত্তর সার্জিক্যাল প্রশিক্ষণ ও ক্লিনিক্যাল অভিজ্ঞতা'
                )}
              </h3>
              <ul className="space-y-4">
                {trainingHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#20202B] leading-relaxed"
                  >
                    <CheckCircle2
                      className="h-5 w-5 text-[#7545A6] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-16 lg:py-24 bg-[#FAF9FC] border-t border-[#ECE8F0]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#7545A6]">
              {t('Approach to Patient Care', 'রোগী সেবার দৃষ্টিভঙ্গি')}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#20202B] text-balance">
              {t(
                'Care Built on Expertise, Compassion and Trust.',
                'দক্ষতা, সহানুভূতি ও আস্থার ওপর গড়ে ওঠা চিকিৎসাসেবা।'
              )}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="rounded-2xl border border-[#ECE8F0] bg-white p-6 space-y-3.5"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1EAF8] text-[#7545A6]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#20202B]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#6B6874]">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Compact Video Insights Slider */}
      <VideoContentSlider />

      {/* Deep Purple Appointment CTA */}
      <AppointmentBanner />
    </>
  );
}

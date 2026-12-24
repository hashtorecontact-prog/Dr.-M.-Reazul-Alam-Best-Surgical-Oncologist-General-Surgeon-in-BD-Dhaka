import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  Building2,
  CheckCircle2,
  GraduationCap,
  MapPin,
  Stethoscope,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { AppointmentBanner } from '../components/AppointmentBanner';
import {
  EDUCATION_TIMELINE,
  getDoctorProfile,
  getEducationTimeline,
  getTrainingHighlights,
} from '../data/doctorProfile';
import { useLanguage } from '../context/LanguageContext';

export function ExperiencePage() {
  const [selectedYear, setSelectedYear] = useState<string>(
    EDUCATION_TIMELINE[2].year
  );
  const { language, t } = useLanguage();
  const profile = getDoctorProfile(language);
  const timeline = getEducationTimeline(language);
  const trainingHighlights = getTrainingHighlights(language);

  return (
    <>
      <SeoHead
        title={t(
          'Qualifications & Experience | Best Surgical Oncologist in Dhaka, Bangladesh',
          'পেশাগত অভিজ্ঞতা ও যোগ্যতা | ডা. এম. রিয়াজুল আলম — ঢাকা, বাংলাদেশ'
        )}
        description={t(
          'Explore the 15+ years of clinical experience, dual BCPS fellowships (FCPS Surgery & FCPS Surgical Oncology), and NICRH Senior Consultant record of Dr. M. Reazul Alam.',
          'ডা. এম. রিয়াজুল আলমের ১৫+ বছরের অভিজ্ঞতা, বিসিপিএস থেকে দ্বৈত এফসিপিএস ফেলোশিপ ও এনআইসিআরএইচ-এ কর্মঅভিজ্ঞতা সম্পর্কে জানুন।'
        )}
        keywords="Best Surgical Oncologist in Dhaka, Best Surgical Oncologist in Bangladesh, FCPS Surgical Oncology BCPS, Senior Consultant NICRH Dhaka, Dr. M. Reazul Alam Qualifications"
        jsonLd={{
          '@type': 'WebPage',
          name: 'Qualifications & Clinical Experience — Dr. M. Reazul Alam',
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
              {t('Academic & Clinical Track Record', 'শিক্ষা ও চিকিৎসা অভিজ্ঞতার বিবরণ')}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#20202B] text-balance">
              {t(
                'Professional Experience & Qualifications',
                'পেশাগত অভিজ্ঞতা ও শিক্ষাগত যোগ্যতা'
              )}
            </h1>
            <p className="text-base sm:text-lg text-[#6B6874] leading-relaxed">
              {t(
                'A journey of continuous medical learning, specialized training and surgical practice.',
                'নিরবচ্ছিন্ন চিকিৎসা শিক্ষা, বিশেষায়িত প্রশিক্ষণ এবং সার্জিক্যাল অভিজ্ঞতার এক নিবেদিত পথচলা।'
              )}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Experience Highlights Number Cards */}
      <section className="py-12 lg:py-16 bg-white border-b border-[#ECE8F0]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="rounded-2xl border border-[#ECE8F0] bg-[#FAF9FC] p-6 space-y-2">
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#48266D]">
                <AnimatedCounter value={15} suffix="+" />
              </p>
              <p className="font-display text-sm font-bold text-[#20202B]">
                {t('Years of Experience', 'বছরের চিকিৎসা অভিজ্ঞতা')}
              </p>
              <p className="text-xs text-[#6B6874]">
                {t(
                  'Clinical medicine and surgical practice since MBBS (2005).',
                  '২০০৫ সালে এমবিবিএস অর্জনের পর থেকে নিরবচ্ছিন্ন চিকিৎসাসেবা।'
                )}
              </p>
            </div>

            <div className="rounded-2xl border border-[#ECE8F0] bg-[#FAF9FC] p-6 space-y-2">
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#48266D]">
                <AnimatedCounter value={4} suffix={t(' Years', ' বছর')} />
              </p>
              <p className="font-display text-sm font-bold text-[#20202B]">
                {t('General Surgery Training', 'জেনারেল সার্জারি প্রশিক্ষণ')}
              </p>
              <p className="text-xs text-[#6B6874]">
                {t(
                  'Postgraduate general surgery residency and clinical training.',
                  'জেনারেল সার্জারিতে স্নাতকোত্তর রেসিডেন্সি ও ক্লিনিক্যাল প্রশিক্ষণ।'
                )}
              </p>
            </div>

            <div className="rounded-2xl border border-[#ECE8F0] bg-[#FAF9FC] p-6 space-y-2">
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#48266D]">
                <AnimatedCounter value={3} suffix={t(' Years', ' বছর')} />
              </p>
              <p className="font-display text-sm font-bold text-[#20202B]">
                {t('Surgical Oncology Training', 'সার্জিক্যাল অনকোলজি প্রশিক্ষণ')}
              </p>
              <p className="text-xs text-[#6B6874]">
                {t(
                  'Advanced subspecialty training in cancer surgery.',
                  'ক্যান্সার সার্জারিতে উচ্চতর বিশেষায়িত সাবস্পেশালিটি প্রশিক্ষণ।'
                )}
              </p>
            </div>

            {profile.surgeryCountConfirmed ? (
              <div className="rounded-2xl border border-[#ECE8F0] bg-[#FAF9FC] p-6 space-y-2">
                <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#48266D]">
                  <AnimatedCounter value={700} suffix="+" />
                </p>
                <p className="font-display text-sm font-bold text-[#20202B]">
                  {t('Successful Surgeries', 'সফল সার্জারি')}
                </p>
                <p className="text-xs text-[#6B6874]">
                  {t(
                    'Complex general and oncological surgical procedures.',
                    'জটিল জেনারেল ও ক্যান্সার সার্জারি পরিচালনা।'
                  )}
                </p>
              </div>
            ) : (
              <div className="rounded-2xl border border-[#ECE8F0] bg-[#FAF9FC] p-6 space-y-2">
                <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#48266D] tabular-nums">
                  <AnimatedCounter value={2} />
                </p>
                <p className="font-display text-sm font-bold text-[#20202B]">
                  {t('BCPS Fellowships (FCPS)', 'বিসিপিএস ফেলোশিপ (এফসিপিএস)')}
                </p>
                <p className="text-xs text-[#6B6874]">
                  {t(
                    'FCPS in Surgery (2019) and Surgical Oncology (2026).',
                    'সার্জারিতে এফসিপিএস (২০১৯) এবং সার্জিক্যাল অনকোলজিতে (২০২৬)।'
                  )}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Interactive Education Timeline */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#7545A6]">
                  {t('Academic Milestones', 'শিক্ষাগত মাইলফলক')}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#20202B]">
                  {t('Medical Education Timeline', 'মেডিকেল শিক্ষার ধারাবাহিকতা')}
                </h2>
                <p className="text-sm sm:text-base text-[#6B6874] leading-relaxed">
                  {t(
                    'Select a qualification year to highlight the academic degree and conferring institution.',
                    'সংশ্লিষ্ট ডিগ্রি ও প্রতিষ্ঠানের বিস্তারিত দেখতে যেকোনো সাল নির্বাচন করুন।'
                  )}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {timeline.map((item) => (
                  <button
                    key={item.year}
                    type="button"
                    onClick={() => setSelectedYear(item.year)}
                    className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all tabular-nums ${
                      selectedYear === item.year
                        ? 'bg-[#7545A6] text-white shadow-xs'
                        : 'border border-[#ECE8F0] bg-[#FAF9FC] text-[#48266D] hover:bg-[#F1EAF8]'
                    }`}
                  >
                    {item.year} · {item.degree}
                  </button>
                ))}
              </div>

              {/* Current Professional Position Card */}
              <div className="rounded-2xl border border-[#E8DDF2] bg-[#FAF9FC] p-6 space-y-3 mt-4">
                <div className="flex items-center gap-2.5 text-[#7545A6]">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                  <span className="text-xs font-semibold tracking-[0.12em]">
                    {t('Current Professional Position', 'বর্তমান কর্মস্থল ও পদবি')}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#20202B]">
                  {t('Senior Consultant', 'সিনিয়র কনসালটেন্ট')}
                </h3>
                <p className="text-sm font-medium text-[#48266D]">
                  {profile.department}
                </p>
                <p className="text-sm text-[#6B6874] leading-relaxed">
                  {profile.institution}
                </p>
                <p className="text-xs text-[#6B6874] flex items-center gap-1.5 pt-1">
                  <MapPin className="h-3.5 w-3.5 text-[#7545A6]" aria-hidden="true" />
                  <span>{profile.institutionLocation}</span>
                </p>
              </div>
            </div>

            {/* Interactive Timeline List */}
            <div className="lg:col-span-7 space-y-5">
              {timeline.map((milestone, idx) => {
                const isSelected = selectedYear === milestone.year;
                return (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.35, delay: idx * 0.06 }}
                    onClick={() => setSelectedYear(milestone.year)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedYear(milestone.year);
                      }
                    }}
                    className={`cursor-pointer rounded-2xl border p-6 sm:p-7 transition-all duration-200 ${
                      isSelected
                        ? 'border-[#7545A6] bg-[#FAF9FC] shadow-[0_12px_30px_rgba(117,69,166,0.08)]'
                        : 'border-[#ECE8F0] bg-white hover:border-[#E8DDF2]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                      <span className="font-display text-sm font-bold text-[#7545A6] tabular-nums">
                        {milestone.year}
                      </span>
                      <GraduationCap
                        className={`h-5 w-5 ${
                          isSelected ? 'text-[#7545A6]' : 'text-[#6B6874]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#20202B]">
                      {milestone.degree}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#48266D]">
                      {milestone.institution}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#6B6874]">
                      {milestone.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Professional Training & Surgical Expertise */}
      <section className="py-16 lg:py-20 bg-[#FAF9FC] border-t border-[#ECE8F0]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl border border-[#ECE8F0] bg-white p-7 sm:p-9 space-y-5"
            >
              <div className="flex items-center gap-2.5 text-[#7545A6]">
                <Award className="h-5 w-5" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-[0.12em]">
                  {t('Postgraduate Fellowships & Training', 'স্নাতকোত্তর ফেলোশিপ ও প্রশিক্ষণ')}
                </span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#20202B]">
                {t('Professional Training', 'পেশাগত প্রশিক্ষণ')}
              </h2>
              <ul className="space-y-3.5">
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

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="rounded-2xl border border-[#ECE8F0] bg-white p-7 sm:p-9 space-y-5"
            >
              <div className="flex items-center gap-2.5 text-[#7545A6]">
                <Stethoscope className="h-5 w-5" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-[0.12em]">
                  {t('Clinical Scope', 'ক্লিনিক্যাল কাজের ক্ষেত্র')}
                </span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#20202B]">
                {t('Surgical Expertise', 'সার্জিক্যাল দক্ষতা')}
              </h2>
              <p className="text-base leading-relaxed text-[#6B6874]">
                {t(
                  'Dr. M. Reazul Alam has experience performing various operations as a primary surgeon for benign and malignant diseases involving the esophagus, stomach, intestine, colon, gallbladder, bile duct, pancreas, breast and soft tissues, alongside hernia and other general surgical conditions.',
                  'ডা. এম. রিয়াজুল আলম প্রাইমারি সার্জন হিসেবে খাদ্যনালী, পাকস্থলী, ক্ষুদ্রান্ত্র, কোলন, পিত্তথলি, পিত্তনালী, অগ্ন্যাশয়, স্তন ও সফট টিস্যুর সাধারণ ও ক্যান্সারজনিত রোগসহ হার্নিয়া ও অন্যান্য জেনারেল সার্জিক্যাল অপারেশন পরিচালনার অভিজ্ঞতা অর্জন করেছেন।'
                )}
              </p>
              <p className="text-sm leading-relaxed text-[#6B6874]">
                {t(
                  'Every patient receives an individualized clinical assessment considering diagnostic imaging, pathology, overall health, and evidence-based surgical planning.',
                  'প্রতিটি রোগীর ইমেজিং রিপোর্ট, প্যাথলজি, সার্বিক শারীরিক অবস্থা ও বিজ্ঞানসম্মত চিকিৎসা নির্দেশিকা বিবেচনা করে ব্যক্তিগত সার্জিক্যাল পরিকল্পনা নির্ধারণ করা হয়।'
                )}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <AppointmentBanner />
    </>
  );
}

import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Building2, GraduationCap, HeartHandshake, Stethoscope } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { DoctorPortraitFrame } from '../components/DoctorPortraitFrame';
import { AppointmentBanner } from '../components/AppointmentBanner';
import { getDoctorProfile } from '../data/doctorProfile';
import { useLanguage } from '../context/LanguageContext';

export function AboutPage() {
  const { language, t } = useLanguage();
  const profile = getDoctorProfile(language);

  return (
    <>
      <SeoHead
        title={t(
          'About Dr. M. Reazul Alam | Best Cancer & General Surgeon in Dhaka, Bangladesh',
          'ডা. এম. রিয়াজুল আলম পরিচিতি | ঢাকা ও বাংলাদেশের অভিজ্ঞ ক্যান্সার ও জেনারেল সার্জন'
        )}
        description={t(
          'Learn about Dr. M. Reazul Alam, MBBS, FCPS (Surgery), FCPS (Surgical Oncology), Senior Consultant at NICRH — trusted surgical oncologist in Dhaka, Bangladesh.',
          'জাতীয় ক্যান্সার গবেষণা ইনস্টিটিউট ও হাসপাতালের (এনআইসিআরএইচ) সিনিয়র কনসালটেন্ট ডা. এম. রিয়াজুল আলমের জীবনবৃত্তান্ত, ডিগ্রি ও চিকিৎসা দর্শন সম্পর্কে জানুন।'
        )}
        keywords="Best Surgical Oncologist in Dhaka, Best Cancer Surgeon in Bangladesh, Best General Surgeon in Dhaka, Dr. M. Reazul Alam, NICRH Senior Consultant, FCPS Surgical Oncology Bangladesh"
        jsonLd={{
          '@type': 'ProfilePage',
          mainEntity: {
            '@type': 'Physician',
            name: 'Dr. M. Reazul Alam',
            medicalSpecialty: ['SurgicalOncology', 'GeneralSurgery'],
            areaServed: ['Dhaka', 'Bangladesh'],
          },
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
              {t('Biography & Clinical Philosophy', 'জীবনী ও চিকিৎসা দর্শন')}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#20202B] text-balance">
              {t('About Dr. M. Reazul Alam', 'ডা. এম. রিয়াজুল আলম সম্পর্কে')}
            </h1>
            <p className="text-base sm:text-lg text-[#6B6874] leading-relaxed">
              {t(
                'Professional Expertise with a Commitment to Compassionate Surgical Care.',
                'পেশাগত দক্ষতা এবং সহানুভূতিশীল সার্জিক্যাল চিকিৎসাসেবার অঙ্গীকার।'
              )}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Editorial Biography & Portrait */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-5 space-y-6"
            >
              <DoctorPortraitFrame variant="about" />

              {/* Professional Dossier Definition List */}
              <div className="rounded-2xl border border-[#ECE8F0] bg-[#FAF9FC] p-6">
                <h2 className="font-display text-base font-bold text-[#20202B] mb-4">
                  {t('Professional Information', 'পেশাগত তথ্য')}
                </h2>
                <dl className="divide-y divide-[#ECE8F0] text-sm">
                  <div className="py-3 flex flex-col gap-0.5">
                    <dt className="text-xs font-medium text-[#6B6874]">{t('Name', 'নাম')}</dt>
                    <dd className="font-semibold text-[#20202B]">{profile.name}</dd>
                  </div>
                  <div className="py-3 flex flex-col gap-0.5">
                    <dt className="text-xs font-medium text-[#6B6874]">{t('Degrees', 'ডিগ্রি')}</dt>
                    <dd className="font-medium text-[#20202B]">
                      {t(
                        'MBBS · FCPS (Surgery) · FCPS (Surgical Oncology)',
                        'এমবিবিএস · এফসিপিএস (সার্জারি) · এফসিপিএস (সার্জিক্যাল অনকোলজি)'
                      )}
                    </dd>
                  </div>
                  <div className="py-3 flex flex-col gap-0.5">
                    <dt className="text-xs font-medium text-[#6B6874]">
                      {t('Specialization', 'বিশেষজ্ঞতা')}
                    </dt>
                    <dd className="font-medium text-[#20202B]">
                      {t(
                        'General Surgery & Surgical Oncology',
                        'জেনারেল সার্জারি ও সার্জিক্যাল অনকোলজি'
                      )}
                    </dd>
                  </div>
                  <div className="py-3 flex flex-col gap-0.5">
                    <dt className="text-xs font-medium text-[#6B6874]">
                      {t('Current Position', 'বর্তমান পদবি')}
                    </dt>
                    <dd className="font-medium text-[#20202B]">
                      {t(
                        'Senior Consultant, Surgical Oncology Department',
                        'সিনিয়র কনসালটেন্ট, সার্জিক্যাল অনকোলজি বিভাগ'
                      )}
                    </dd>
                  </div>
                  <div className="py-3 flex flex-col gap-0.5">
                    <dt className="text-xs font-medium text-[#6B6874]">
                      {t('Institution', 'কর্মস্থল')}
                    </dt>
                    <dd className="font-medium text-[#20202B]">
                      {profile.institution}, {profile.institutionLocation}
                    </dd>
                  </div>
                  {profile.bmdcVerified && (
                    <div className="py-3 flex flex-col gap-0.5">
                      <dt className="text-xs font-medium text-[#6B6874]">
                        {t('BMDC Registration Number', 'বিএমডিসি রেজিস্ট্রেশন নম্বর')}
                      </dt>
                      <dd className="font-medium text-[#20202B] tabular-nums">
                        {profile.bmdcNumber}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            </motion.div>

            {/* Editorial Narrative */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-7 space-y-10"
            >
              <div className="space-y-5">
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#20202B]">
                  {t('Clinical Biography', 'সংক্ষিপ্ত পরিচিতি')}
                </h2>

                <div className="space-y-5 text-base sm:text-[17px] leading-[1.78] text-[#20202B]/90 max-w-prose">
                  <p>
                    {t(
                      'Dr. M. Reazul Alam is a General Surgeon and Surgical Oncologist serving as a Senior Consultant in the Surgical Oncology Department at the National Institute of Cancer Research & Hospital (NICRH), Mohakhali, Dhaka.',
                      'ডা. এম. রিয়াজুল আলম একজন জেনারেল সার্জন ও সার্জিক্যাল অনকোলজিস্ট, যিনি বর্তমানে ঢাকার মহাখালীস্থ জাতীয় ক্যান্সার গবেষণা ইনস্টিটিউট ও হাসপাতালের (এনআইসিআরএইচ) সার্জিক্যাল অনকোলজি বিভাগের সিনিয়র কনসালটেন্ট হিসেবে কর্মরত আছেন।'
                    )}
                  </p>
                  <p>
                    {t(
                      'He holds an MBBS degree from Khulna Medical College and postgraduate qualifications in FCPS (Surgery) and FCPS (Surgical Oncology) from the Bangladesh College of Physicians and Surgeons (BCPS).',
                      'তিনি খুলনা মেডিকেল কলেজ থেকে এমবিবিএস ডিগ্রি এবং বাংলাদেশ কলেজ অব ফিজিশিয়ানস অ্যান্ড সার্জনস (বিসিপিএস) থেকে এফসিপিএস (সার্জারি) ও এফসিপিএস (সার্জিক্যাল অনকোলজি) উচ্চতর ডিগ্রি অর্জন করেন।'
                    )}
                  </p>
                  <p>
                    {t(
                      'His professional training includes four years of postgraduate training in General Surgery, three years of advanced training in Surgical Oncology and additional training in endolaparoscopic surgery.',
                      'তাঁর পেশাগত প্রশিক্ষণের মধ্যে রয়েছে জেনারেল সার্জারিতে চার বছরের স্নাতকোত্তর প্রশিক্ষণ, সার্জিক্যাল অনকোলজিতে তিন বছরের উচ্চতর প্রশিক্ষণ এবং এন্ডোল্যাপারোস্কোপিক সার্জারিতে অতিরিক্ত বিশেষায়িত প্রশিক্ষণ।'
                    )}
                  </p>
                  <p>
                    {t(
                      'His surgical experience covers the management of benign and malignant diseases involving the gastrointestinal tract, breast, hepatobiliary system, pancreas and soft tissues, along with various general surgical conditions.',
                      'তাঁর সার্জিক্যাল অভিজ্ঞতার মধ্যে রয়েছে পরিপাকতন্ত্র, স্তন, পিত্তথলি ও পিত্তনালী, অগ্ন্যাশয় এবং সফট টিস্যুর সাধারণ ও ক্যান্সারজনিত রোগসহ নানা ধরনের জেনারেল সার্জিক্যাল সমস্যার চিকিৎসা।'
                    )}
                  </p>
                  <p>
                    {t(
                      'He is committed to combining specialized surgical knowledge with careful clinical evaluation and compassionate patient care.',
                      'বিশেষায়িত সার্জিক্যাল জ্ঞান, নিখুঁত রোগ নির্ণয় এবং রোগীর প্রতি আন্তরিক সহানুভূতির সমন্বয়ে মানসম্মত চিকিৎসাসেবা প্রদানে তিনি প্রতিশ্রুতিবদ্ধ।'
                    )}
                  </p>
                </div>
              </div>

              {/* Institutional & Academic Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="rounded-xl border border-[#ECE8F0] bg-[#FAF9FC] p-5 space-y-2">
                  <GraduationCap className="h-5 w-5 text-[#7545A6]" aria-hidden="true" />
                  <p className="font-display text-sm font-bold text-[#20202B]">
                    {t('Dual BCPS Fellowships', 'দ্বৈত বিসিপিএস ফেলোশিপ')}
                  </p>
                  <p className="text-xs text-[#6B6874] leading-relaxed">
                    {t(
                      'FCPS (Surgery) and FCPS (Surgical Oncology) from BCPS.',
                      'বিসিপিএস থেকে এফসিপিএস (সার্জারি) ও এফসিপিএস (সার্জিক্যাল অনকোলজি)।'
                    )}
                  </p>
                </div>
                <div className="rounded-xl border border-[#ECE8F0] bg-[#FAF9FC] p-5 space-y-2">
                  <Building2 className="h-5 w-5 text-[#7545A6]" aria-hidden="true" />
                  <p className="font-display text-sm font-bold text-[#20202B]">
                    {t('NICRH Senior Consultant', 'এনআইসিআরএইচ সিনিয়র কনসালটেন্ট')}
                  </p>
                  <p className="text-xs text-[#6B6874] leading-relaxed">
                    {t(
                      'Surgical Oncology Department, Mohakhali, Dhaka.',
                      'সার্জিক্যাল অনকোলজি বিভাগ, মহাখালী, ঢাকা।'
                    )}
                  </p>
                </div>
                <div className="rounded-xl border border-[#ECE8F0] bg-[#FAF9FC] p-5 space-y-2">
                  <Stethoscope className="h-5 w-5 text-[#7545A6]" aria-hidden="true" />
                  <p className="font-display text-sm font-bold text-[#20202B]">
                    {t('Endolaparoscopic Focus', 'এন্ডোল্যাপারোস্কোপিক দক্ষতা')}
                  </p>
                  <p className="text-xs text-[#6B6874] leading-relaxed">
                    {t(
                      'Additional training in minimally invasive surgery.',
                      'মিনিম্যালি ইনভেসিভ বা কিহোল সার্জারিতে উচ্চতর প্রশিক্ষণ।'
                    )}
                  </p>
                </div>
              </div>

              {/* Medical Philosophy Section */}
              <div className="rounded-2xl border border-[#E8DDF2] bg-[#FAF9FC] p-7 sm:p-9 space-y-4">
                <div className="flex items-center gap-2.5 text-[#7545A6]">
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                  <span className="text-xs font-semibold tracking-[0.12em]">
                    {t('Medical Philosophy', 'চিকিৎসা দর্শন')}
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#20202B] text-balance">
                  {t(
                    'Every Patient Deserves Thoughtful and Compassionate Care.',
                    'প্রতিটি রোগীই মনোযোগী ও সহানুভূতিশীল চিকিৎসার অধিকারী।'
                  )}
                </h2>
                <div className="space-y-4 text-base leading-relaxed text-[#6B6874]">
                  <p>
                    {t(
                      'Good surgical care begins with understanding the patient. Every individual has different needs, concerns and circumstances. A responsible approach to treatment involves careful assessment, clear communication and consideration of appropriate treatment options.',
                      'ভালো সার্জিক্যাল চিকিৎসার শুরু হয় রোগীকে সঠিকভাবে বোঝার মাধ্যমে। প্রতিটি রোগীর প্রয়োজন, দুশ্চিন্তা এবং শারীরিক অবস্থা ভিন্ন। দায়িত্বশীল চিকিৎসার অর্থ হলো নিখুঁত মূল্যায়ন, স্পষ্ট আলোচনা এবং সবচেয়ে উপযুক্ত চিকিৎসা পদ্ধতি বেছে নেওয়া।'
                    )}
                  </p>
                  <p>
                    {t(
                      'The goal is to provide professional surgical care while treating every patient with dignity, empathy and respect.',
                      'আমাদের লক্ষ্য হলো প্রতিটি রোগীকে মর্যাদা, সহানুভূতি ও সম্মানের সাথে মানসম্মত সার্জিক্যাল চিকিৎসাসেবা প্রদান করা।'
                    )}
                  </p>
                </div>
                <div className="pt-2 flex flex-wrap gap-4">
                  <Link
                    to="/treatments"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7545A6] hover:text-[#48266D] transition-colors"
                  >
                    <span>
                      {t('Explore Surgical Treatments', 'সার্জিক্যাল চিকিৎসা সেবাসমূহ দেখুন')}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/experience"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#48266D] hover:text-[#7545A6] transition-colors"
                  >
                    <span>
                      {t('View Qualifications Timeline', 'শিক্ষা ও প্রশিক্ষণ তালিকা দেখুন')}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <AppointmentBanner />
    </>
  );
}

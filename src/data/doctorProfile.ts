export interface ChamberLocation {
  id: string;
  name: string;
  address: string;
  area: string;
  days: string;
  hours: string;
  mapsQuery: string;
}

export interface EducationMilestone {
  year: string;
  degree: string;
  institution: string;
  detail: string;
}

export const DOCTOR_PROFILE = {
  name: 'Dr. M. Reazul Alam',
  shortRole: 'Surgical Oncologist & General Surgeon',
  positionTitle: 'Senior Consultant (Surgery)',
  department: 'Surgical Oncology Department',
  institution: 'National Institute of Cancer Research & Hospital (NICRH)',
  institutionShort: 'NICRH, Dhaka',
  institutionLocation: 'Mohakhali, Dhaka, Bangladesh',
  credentialsLine: 'MBBS | FCPS (Surgery) | FCPS (Surgical Oncology)',
  whatsappDisplay: '+880 1511-753639',
  whatsappTel: '+8801511753639',
  whatsappUrl: 'https://wa.me/8801511753639',
  facebookUrl: 'https://www.facebook.com/dr.m.reazul',
  // Verification flags per clinical content governance:
  // Set to true only after explicit verification/confirmation from Dr. M. Reazul Alam.
  bmdcVerified: false,
  bmdcNumber: '42271',
  surgeryCountConfirmed: false,
  surgeryCountLabel: '700+ Successful Surgeries',
} as const;

export const CHAMBERS: ChamberLocation[] = [
  {
    id: 'al-manar',
    name: 'Al-Manar Hospital',
    address: 'Building No-1, Satmasjid Road, Dhanmondi, Dhaka, Bangladesh',
    area: 'Dhanmondi, Dhaka',
    days: 'Saturday – Thursday',
    hours: '3:00 PM – 5:00 PM',
    mapsQuery: 'Al-Manar Hospital, Building No-1, Satmasjid Road, Dhanmondi, Dhaka, Bangladesh',
  },
  {
    id: 'janoseba',
    name: 'Janoseba Hospital & Diagnostic Centre',
    address: 'Babor Road, Shyamoli, Dhaka, Bangladesh',
    area: 'Shyamoli, Dhaka',
    days: 'Saturday – Thursday',
    hours: '6:00 PM – 9:00 PM',
    mapsQuery: 'Janoseba Hospital & Diagnostic Centre, Babor Road, Shyamoli, Dhaka, Bangladesh',
  },
];

export const EDUCATION_TIMELINE: EducationMilestone[] = [
  {
    year: '2005',
    degree: 'MBBS',
    institution: 'Khulna Medical College',
    detail: 'Foundational medical degree and clinical training in medicine and surgery.',
  },
  {
    year: '2019',
    degree: 'FCPS (Surgery)',
    institution: 'Bangladesh College of Physicians and Surgeons (BCPS)',
    detail: 'Fellowship qualification following four years of postgraduate training in General Surgery.',
  },
  {
    year: '2026',
    degree: 'FCPS (Surgical Oncology)',
    institution: 'Bangladesh College of Physicians and Surgeons (BCPS)',
    detail: 'Subspecialty fellowship qualification following three years of advanced training in Surgical Oncology.',
  },
];

export const TRAINING_HIGHLIGHTS = [
  '4 Years of Postgraduate Training in General Surgery',
  '3 Years of Advanced Training in Surgical Oncology',
  'Advanced Training in Endolaparoscopic Surgery',
  'Experience performing complex general and cancer surgeries as a primary surgeon',
];

export function getDoctorProfile(lang: 'en' | 'bn') {
  if (lang === 'en') {
    return DOCTOR_PROFILE;
  }
  return {
    ...DOCTOR_PROFILE,
    name: 'ডা. এম. রিয়াজুল আলম',
    shortRole: 'সার্জিক্যাল অনকোলজিস্ট ও জেনারেল সার্জন',
    positionTitle: 'সিনিয়র কনসালটেন্ট (সার্জারি)',
    department: 'সার্জিক্যাল অনকোলজি বিভাগ',
    institution: 'জাতীয় ক্যান্সার গবেষণা ইনস্টিটিউট ও হাসপাতাল (এনআইসিআরএইচ)',
    institutionShort: 'এনআইসিআরএইচ, ঢাকা',
    institutionLocation: 'মহাখালী, ঢাকা, বাংলাদেশ',
    credentialsLine: 'এমবিবিএস | এফসিপিএস (সার্জারি) | এফসিপিএস (সার্জিক্যাল অনকোলজি)',
    surgeryCountLabel: '৭০০+ সফল সার্জারি',
  } as const;
}

export const CHAMBERS_BN: ChamberLocation[] = [
  {
    id: 'al-manar',
    name: 'আল-মানার হাসপাতাল',
    address: 'ভবন নং-১, সাতমসজিদ রোড, ধানমন্ডি, ঢাকা, বাংলাদেশ',
    area: 'ধানমন্ডি, ঢাকা',
    days: 'শনিবার – বৃহস্পতিবার',
    hours: 'বিকাল ৩:০০ – বিকাল ৫:০০',
    mapsQuery: 'Al-Manar Hospital, Building No-1, Satmasjid Road, Dhanmondi, Dhaka, Bangladesh',
  },
  {
    id: 'janoseba',
    name: 'জনসেবা হাসপাতাল অ্যান্ড ডায়াগনস্টিক সেন্টার',
    address: 'বাবর রোড, শ্যামলী, ঢাকা, বাংলাদেশ',
    area: 'শ্যামলী, ঢাকা',
    days: 'শনিবার – বৃহস্পতিবার',
    hours: 'সন্ধ্যা ৬:০০ – রাত ৯:০০',
    mapsQuery: 'Janoseba Hospital & Diagnostic Centre, Babor Road, Shyamoli, Dhaka, Bangladesh',
  },
];

export function getChambers(lang: 'en' | 'bn'): ChamberLocation[] {
  return lang === 'bn' ? CHAMBERS_BN : CHAMBERS;
}

export const EDUCATION_TIMELINE_BN: EducationMilestone[] = [
  {
    year: '2005',
    degree: 'এমবিবিএস',
    institution: 'খুলনা মেডিকেল কলেজ',
    detail: 'চিকিৎসাবিজ্ঞান ও সার্জারিতে মৌলিক স্নাতক ডিগ্রি ও ক্লিনিক্যাল প্রশিক্ষণ।',
  },
  {
    year: '2019',
    degree: 'এফসিপিএস (সার্জারি)',
    institution: 'বাংলাদেশ কলেজ অব ফিজিশিয়ানস অ্যান্ড সার্জনস (বিসিপিএস)',
    detail: 'জেনারেল সার্জারিতে চার বছরের স্নাতকোত্তর প্রশিক্ষণ শেষে ফেলোশিপ অর্জন।',
  },
  {
    year: '2026',
    degree: 'এফসিপিএস (সার্জিক্যাল অনকোলজি)',
    institution: 'বাংলাদেশ কলেজ অব ফিজিশিয়ানস অ্যান্ড সার্জনস (বিসিপিএস)',
    detail: 'সার্জিক্যাল অনকোলজিতে তিন বছরের উচ্চতর প্রশিক্ষণ শেষে বিশেষায়িত ফেলোশিপ অর্জন।',
  },
];

export function getEducationTimeline(lang: 'en' | 'bn'): EducationMilestone[] {
  return lang === 'bn' ? EDUCATION_TIMELINE_BN : EDUCATION_TIMELINE;
}

export const TRAINING_HIGHLIGHTS_BN = [
  'জেনারেল সার্জারিতে ৪ বছরের স্নাতকোত্তর প্রশিক্ষণ',
  'সার্জিক্যাল অনকোলজিতে ৩ বছরের উচ্চতর বিশেষায়িত প্রশিক্ষণ',
  'এন্ডোল্যাপারোস্কোপিক সার্জারিতে উচ্চতর প্রশিক্ষণ',
  'প্রাইমারি সার্জন হিসেবে জটিল জেনারেল ও ক্যান্সার সার্জারি পরিচালনার অভিজ্ঞতা',
];

export function getTrainingHighlights(lang: 'en' | 'bn'): string[] {
  return lang === 'bn' ? TRAINING_HIGHLIGHTS_BN : TRAINING_HIGHLIGHTS;
}

export function buildWhatsAppAppointmentLink(message?: string): string {
  const defaultMsg =
    'Hello, I would like to request an appointment consultation with Dr. M. Reazul Alam.';
  const encoded = encodeURIComponent(message || defaultMsg);
  return `${DOCTOR_PROFILE.whatsappUrl}?text=${encoded}`;
}

export function buildGoogleMapsLink(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

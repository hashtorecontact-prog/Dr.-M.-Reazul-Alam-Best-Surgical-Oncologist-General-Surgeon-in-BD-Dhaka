export interface TreatmentArea {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  procedures: string[];
  iconName:
    | 'ShieldCheck'
    | 'Activity'
    | 'HeartHandshake'
    | 'Stethoscope'
    | 'Layers'
    | 'Microscope'
    | 'ClipboardCheck';
  homeFeatured: boolean;
}

export const TREATMENTS: TreatmentArea[] = [
  {
    id: 'cancer-surgery',
    number: '01',
    title: 'Cancer Surgery',
    shortDescription:
      'Specialized surgical management of cancer with an individualized approach to treatment.',
    fullDescription:
      'Specialized surgical management of malignant diseases, with treatment planning based on the type, location, and clinical condition of each cancer.',
    procedures: [
      'Surgical Oncology',
      'Cancer Surgery',
      'Management of selected malignant conditions',
      'Individualized surgical assessment',
    ],
    iconName: 'ShieldCheck',
    homeFeatured: true,
  },
  {
    id: 'gastrointestinal-cancer-surgery',
    number: '02',
    title: 'Gastrointestinal Cancer Surgery',
    shortDescription:
      'Surgical treatment of cancers affecting the esophagus, stomach, intestine, colon, rectum and other gastrointestinal organs.',
    fullDescription:
      'Expertise in surgical management of gastrointestinal malignancies involving various organs of the digestive system, guided by thorough diagnostic staging.',
    procedures: [
      'Esophageal Cancer Surgery',
      'Stomach Cancer Surgery',
      'Intestinal Cancer Surgery',
      'Colon Cancer Surgery',
      'Rectal Cancer Surgery',
    ],
    iconName: 'Activity',
    homeFeatured: true,
  },
  {
    id: 'breast-cancer-surgery',
    number: '03',
    title: 'Breast Cancer Surgery',
    shortDescription:
      'Specialized surgical care for breast cancer, with attention to appropriate treatment planning.',
    fullDescription:
      'Surgical management of breast cancer with careful attention to clinical evaluation, diagnostic imaging review, and individualized treatment planning.',
    procedures: [
      'Breast Cancer Evaluation',
      'Surgical Management',
      'Individualized Treatment Planning',
    ],
    iconName: 'HeartHandshake',
    homeFeatured: true,
  },
  {
    id: 'hepatobiliary-pancreatic-surgery',
    number: '04',
    title: 'Hepatobiliary & Pancreatic Surgery',
    shortDescription:
      'Surgical management of conditions affecting the gallbladder, bile duct and pancreas.',
    fullDescription:
      'Surgical management of diseases affecting the gallbladder, bile duct, and pancreas, including selected benign and malignant conditions.',
    procedures: [
      'Gallbladder Cancer Surgery',
      'Bile Duct Cancer Surgery',
      'Pancreatic Cancer Surgery',
    ],
    iconName: 'Stethoscope',
    homeFeatured: true,
  },
  {
    id: 'soft-tissue-tumor-surgery',
    number: '05',
    title: 'Soft Tissue Tumor Surgery',
    shortDescription:
      'Professional surgical management of soft tissue tumors and sarcomas based on clinical assessment.',
    fullDescription:
      'Professional surgical management of soft tissue tumors and sarcomas based on appropriate clinical assessment and multidisciplinary considerations.',
    procedures: [
      'Soft Tissue Tumors',
      'Soft Tissue Sarcomas',
      'Surgical Evaluation',
    ],
    iconName: 'Layers',
    homeFeatured: false,
  },
  {
    id: 'minimally-invasive-surgery',
    number: '06',
    title: 'Minimally Invasive / Endolaparoscopic Surgery',
    shortDescription:
      'Advanced endolaparoscopic and keyhole surgical techniques where clinically appropriate.',
    fullDescription:
      'Training in advanced endolaparoscopic surgery and minimally invasive surgical approaches, utilized where clinically suitable for patient care.',
    procedures: [
      'Laparoscopic Surgery',
      'Endolaparoscopic Techniques',
      'Keyhole Surgical Approaches',
    ],
    iconName: 'Microscope',
    homeFeatured: true,
  },
  {
    id: 'general-surgery',
    number: '07',
    title: 'General Surgery',
    shortDescription:
      'Surgical treatment of common conditions including hernia and other general surgical diseases.',
    fullDescription:
      'Management of various general surgical conditions through structured clinical evaluation and responsible surgical treatment.',
    procedures: [
      'Hernia Surgery',
      'Benign Surgical Conditions',
      'Other General Surgical Conditions',
    ],
    iconName: 'ClipboardCheck',
    homeFeatured: true,
  },
];

export const MEDICAL_DISCLAIMER =
  'Information on this website is intended for general educational purposes and does not replace professional medical consultation, diagnosis or treatment.';

export const TREATMENTS_BN: TreatmentArea[] = [
  {
    id: 'cancer-surgery',
    number: '01',
    title: 'ক্যান্সার সার্জারি',
    shortDescription:
      'প্রতিটি রোগীর অবস্থা ও প্রয়োজন অনুযায়ী ক্যান্সারের বিশেষায়িত সার্জিক্যাল চিকিৎসা।',
    fullDescription:
      'ক্যান্সারের ধরন, অবস্থান এবং রোগীর সার্বিক শারীরিক অবস্থা বিবেচনায় নিয়ে পরিকল্পিত ও বিশেষায়িত সার্জিক্যাল চিকিৎসা।',
    procedures: [
      'সার্জিক্যাল অনকোলজি',
      'ক্যান্সার সার্জারি',
      'নির্বাচিত ম্যালিগন্যান্ট রোগের চিকিৎসা',
      'ব্যক্তিগত চিকিৎসা মূল্যায়ন',
    ],
    iconName: 'ShieldCheck',
    homeFeatured: true,
  },
  {
    id: 'gastrointestinal-cancer-surgery',
    number: '02',
    title: 'পরিপাকতন্ত্রের (জিআই) ক্যান্সার সার্জারি',
    shortDescription:
      'খাদ্যনালী, পাকস্থলী, ক্ষুদ্রান্ত্র, কোলন ও মলাশয়ের ক্যান্সারের সার্জিক্যাল চিকিৎসা।',
    fullDescription:
      'সঠিক রোগ নির্ণয় ও স্টেজিংয়ের মাধ্যমে খাদ্যনালী, পাকস্থলী, অন্ত্র, কোলন ও মলাশয়সহ পরিপাকতন্ত্রের বিভিন্ন অঙ্গের ক্যান্সারের সার্জিক্যাল চিকিৎসা।',
    procedures: [
      'খাদ্যনালীর ক্যান্সার সার্জারি',
      'পাকস্থলীর ক্যান্সার সার্জারি',
      'অন্ত্রের ক্যান্সার সার্জারি',
      'কোলন ক্যান্সার সার্জারি',
      'মলাশয় (রেকটাল) ক্যান্সার সার্জারি',
    ],
    iconName: 'Activity',
    homeFeatured: true,
  },
  {
    id: 'breast-cancer-surgery',
    number: '03',
    title: 'স্তন ক্যান্সার সার্জারি',
    shortDescription:
      'যথাযথ চিকিৎসা পরিকল্পনার মাধ্যমে স্তন ক্যান্সারের বিশেষায়িত সার্জিক্যাল সেবা।',
    fullDescription:
      'ক্লিনিক্যাল পরীক্ষা, ডায়াগনস্টিক ইমেজিং পর্যালোচনা এবং রোগী-কেন্দ্রিক পরিকল্পনার মাধ্যমে স্তন ক্যান্সারের সার্জিক্যাল চিকিৎসা।',
    procedures: [
      'স্তন ক্যান্সার মূল্যায়ন',
      'সার্জিক্যাল চিকিৎসা ব্যবস্থাপনা',
      'ব্যক্তিগত চিকিৎসা পরিকল্পনা',
    ],
    iconName: 'HeartHandshake',
    homeFeatured: true,
  },
  {
    id: 'hepatobiliary-pancreatic-surgery',
    number: '04',
    title: 'হেপাটোবিলিয়ারি ও প্যানক্রিয়াটিক সার্জারি',
    shortDescription:
      'পিত্তথলি, পিত্তনালী ও অগ্ন্যাশয়ের বিভিন্ন রোগের সার্জিক্যাল চিকিৎসা।',
    fullDescription:
      'পিত্তথলি, পিত্তনালী ও অগ্ন্যাশয়ের সাধারণ এবং ক্যান্সারজনিত জটিল রোগের সার্জিক্যাল ব্যবস্থাপনা।',
    procedures: [
      'পিত্তথলির ক্যান্সার সার্জারি',
      'পিত্তনালীর ক্যান্সার সার্জারি',
      'অগ্ন্যাশয়ের (প্যানক্রিয়াটিক) ক্যান্সার সার্জারি',
    ],
    iconName: 'Stethoscope',
    homeFeatured: true,
  },
  {
    id: 'soft-tissue-tumor-surgery',
    number: '05',
    title: 'সফট টিস্যু টিউমার সার্জারি',
    shortDescription:
      'সঠিক ক্লিনিক্যাল মূল্যায়নের ভিত্তিতে সফট টিস্যু টিউমার ও সারকোমার সার্জিক্যাল চিকিৎসা।',
    fullDescription:
      'যথাযথ ক্লিনিক্যাল পরীক্ষা ও সমন্বিত চিকিৎসা বিবেচনায় সফট টিস্যু টিউমার ও সারকোমার দক্ষ সার্জিক্যাল ব্যবস্থাপনা।',
    procedures: [
      'সফট টিস্যু টিউমার',
      'সফট টিস্যু সারকোমা',
      'সার্জিক্যাল মূল্যায়ন',
    ],
    iconName: 'Layers',
    homeFeatured: false,
  },
  {
    id: 'minimally-invasive-surgery',
    number: '06',
    title: 'মিনিম্যালি ইনভেসিভ / এন্ডোল্যাপারোস্কোপিক সার্জারি',
    shortDescription:
      'প্রয়োজন ও উপযুক্ততা অনুযায়ী আধুনিক এন্ডোল্যাপারোস্কোপিক ও কিহোল সার্জারি।',
    fullDescription:
      'রোগীর শারীরিক অবস্থা ও রোগের ধরন অনুযায়ী উপযুক্ত ক্ষেত্রে আধুনিক এন্ডোল্যাপারোস্কোপিক ও স্বল্প-কাটাছেঁড়ার (মিনিম্যালি ইনভেসিভ) সার্জারি।',
    procedures: [
      'ল্যাপারোস্কোপিক সার্জারি',
      'এন্ডোল্যাপারোস্কোপিক পদ্ধতি',
      'কিহোল সার্জিক্যাল চিকিৎসা',
    ],
    iconName: 'Microscope',
    homeFeatured: true,
  },
  {
    id: 'general-surgery',
    number: '07',
    title: 'জেনারেল সার্জারি',
    shortDescription:
      'হার্নিয়াসহ সাধারণ বিভিন্ন সার্জিক্যাল রোগের সুশৃঙ্খল সার্জিক্যাল চিকিৎসা।',
    fullDescription:
      'যথাযথ পরীক্ষা-নিরীক্ষা ও দায়িত্বশীল ক্লিনিক্যাল সিদ্ধান্তের মাধ্যমে হার্নিয়া ও সাধারণ বিভিন্ন সার্জিক্যাল রোগের চিকিৎসা।',
    procedures: [
      'হার্নিয়া সার্জারি',
      'সাধারণ (বিনাইন) সার্জিক্যাল সমস্যা',
      'অন্যান্য জেনারেল সার্জিক্যাল রোগ',
    ],
    iconName: 'ClipboardCheck',
    homeFeatured: true,
  },
];

export const MEDICAL_DISCLAIMER_BN =
  'এই ওয়েবসাইটের তথ্য শুধুমাত্র সাধারণ স্বাস্থ্য সচেতনতার উদ্দেশ্যে প্রদান করা হয়েছে; এটি সরাসরি চিকিৎসকের পরামর্শ, রোগ নির্ণয় বা চিকিৎসার বিকল্প নয়।';

export function getTreatments(lang: 'en' | 'bn'): TreatmentArea[] {
  return lang === 'bn' ? TREATMENTS_BN : TREATMENTS;
}

export function getMedicalDisclaimer(lang: 'en' | 'bn'): string {
  return lang === 'bn' ? MEDICAL_DISCLAIMER_BN : MEDICAL_DISCLAIMER;
}

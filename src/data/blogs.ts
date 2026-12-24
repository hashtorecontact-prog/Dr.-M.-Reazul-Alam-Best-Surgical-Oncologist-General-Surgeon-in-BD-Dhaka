import { BLOG_CATEGORY_LABELS_BN, BLOG_TRANSLATIONS_BN } from './blogsBn';

const BLOG_IMAGE_1 = '/assets/blogs/blog1.jpg';
const BLOG_IMAGE_2 = '/assets/blogs/blog2.jpg';
const BLOG_IMAGE_3 = '/assets/blogs/blog3.jpg';
const BLOG_IMAGE_4 = '/assets/blogs/blog4.jpg';
const BLOG_IMAGE_5 = '/assets/blogs/blog5.jpg';

export type BlogCategory =
  | 'Cancer Awareness'
  | 'Cancer Prevention'
  | 'Surgical Oncology'
  | 'Breast Health'
  | 'Gastrointestinal Health'
  | 'General Surgery'
  | 'Patient Education'
  | 'Healthy Living';

export const BLOG_CATEGORIES: BlogCategory[] = [
  'Cancer Awareness',
  'Cancer Prevention',
  'Surgical Oncology',
  'Breast Health',
  'Gastrointestinal Health',
  'General Surgery',
  'Patient Education',
  'Healthy Living',
];

export interface BlogArticle {
  slug: string;
  title: string;
  category: BlogCategory;
  excerpt: string;
  publishedDate: string;
  readingTime: string;
  image: string;
  imageAlt: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bulletPoints?: string[];
  }[];
  keyTakeaway: string;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'understanding-cancer-early-signs-timely-evaluation',
    title: 'Understanding Cancer: Early Signs and the Importance of Timely Evaluation',
    category: 'Cancer Awareness',
    excerpt:
      'Recognizing persistent changes in your body and seeking structured medical evaluation early can make an important difference in clinical planning.',
    publishedDate: 'November 2026',
    readingTime: '5 min read',
    image: BLOG_IMAGE_1,
    imageAlt: 'Surgical oncology awareness guide by Dr. M. Reazul Alam at NICRH',
    sections: [
      {
        heading: 'Why Awareness Matters',
        paragraphs: [
          'Cancer refers to a broad group of diseases in which abnormal cells divide without normal biological control. Different types of cancer behave differently depending on the organ involved and the specific cellular characteristics.',
          'Many early symptoms overlap with common, non-cancerous health conditions. Because of this, understanding when a symptom warrants medical evaluation helps patients consult an appropriate physician without unnecessary delay or undue panic.',
        ],
      },
      {
        heading: 'Signs That Warrant Clinical Attention',
        paragraphs: [
          'While a single symptom rarely confirms a diagnosis on its own, changes that persist over several weeks should be discussed with a qualified doctor:',
        ],
        bulletPoints: [
          'A new, unexplained lump or swelling in the breast, neck, armpit, or soft tissue',
          'Persistent changes in bowel habits or difficulty swallowing',
          'Unexplained weight loss or ongoing loss of appetite',
          'A sore or ulcer that fails to heal over an expected period',
          'Unusual bleeding or discharge that does not resolve',
        ],
      },
      {
        heading: 'What Happens During Timely Evaluation',
        paragraphs: [
          'A structured medical evaluation begins with a careful clinical history and physical examination. Depending on the findings, a physician may recommend targeted blood tests, diagnostic imaging, endoscopy, or tissue biopsy.',
          'Early evaluation does not mean assuming the worst. Often, it either reassures the patient by ruling out serious illness or allows any needed treatment to be planned thoughtfully when options may be broader.',
        ],
      },
    ],
    keyTakeaway:
      'Persistent physical changes deserve a calm, structured evaluation by a qualified clinician rather than waiting indefinitely or relying on unverified advice.',
  },
  {
    slug: 'why-early-detection-matters-in-cancer-care',
    title: 'Why Early Detection Matters in Cancer Care',
    category: 'Cancer Prevention',
    excerpt:
      'How timely screening, clinical examination, and prompt diagnostic follow-up support clearer treatment planning and patient-centered care.',
    publishedDate: 'November 2026',
    readingTime: '4 min read',
    image: BLOG_IMAGE_5,
    imageAlt: 'Modern surgical oncology care and early detection awareness by Dr. M. Reazul Alam',
    sections: [
      {
        heading: 'The Purpose of Early Detection',
        paragraphs: [
          'Early detection encompasses both regular screening in people without symptoms and prompt diagnostic assessment when early signs appear. The central aim is to identify localized changes before they become more complex to manage.',
          'When an illness is evaluated at an earlier stage, physicians have clearer anatomical information and can discuss a wider range of clinical pathways with the patient and family.',
        ],
      },
      {
        heading: 'Screening vs. Diagnostic Evaluation',
        paragraphs: [
          'Screening tests are designed for individuals who feel well, helping identify subtle changes early—such as clinical breast examinations, mammography when advised by age and risk profile, or endoscopic evaluations where indicated.',
          'Diagnostic evaluation, by contrast, investigates a specific concern or symptom. Both rely on accurate clinical judgment and evidence-based medical guidelines.',
        ],
      },
      {
        heading: 'Taking Informed Steps',
        paragraphs: [
          'Patients benefit from knowing their family medical history, attending routine health check-ups, and consulting a specialist promptly when recommended by their primary physician.',
        ],
      },
    ],
    keyTakeaway:
      'Timely screening and prompt follow-up of persistent symptoms give clinicians the clearest foundation for responsible treatment planning.',
  },
  {
    slug: 'breast-cancer-awareness-symptoms-evaluation-treatment',
    title: 'Breast Cancer Awareness: Symptoms, Evaluation and Treatment Options',
    category: 'Breast Health',
    excerpt:
      'An educational guide to recognizing breast changes, understanding triple assessment, and discussing individualized surgical planning.',
    publishedDate: 'October 2026',
    readingTime: '6 min read',
    image: BLOG_IMAGE_2,
    imageAlt: 'Breast cancer awareness and timely surgical evaluation by Dr. M. Reazul Alam',
    sections: [
      {
        heading: 'Recognizing Changes in Breast Health',
        paragraphs: [
          'Many breast lumps and discomforts are benign, such as cysts or benign fibroadenomas. However, any new or persistent breast change should be evaluated professionally.',
        ],
        bulletPoints: [
          'A painless or firm lump in the breast or underarm area',
          'Noticeable change in breast size, contour, or skin texture (such as dimpling)',
          'Recent nipple inversion or unexpected nipple discharge',
          'Persistent localized breast skin redness or thickening',
        ],
      },
      {
        heading: 'How Breast Concerns Are Evaluated',
        paragraphs: [
          'Standard medical evaluation typically follows a structured process often called triple assessment: a clinical breast examination, appropriate breast imaging (ultrasound and/or mammography depending on age), and tissue sampling (core needle biopsy or fine-needle aspiration) if a concerning lesion is found.',
          'This systematic assessment ensures that surgical or medical decisions are based on accurate pathological diagnosis rather than guesswork.',
        ],
      },
      {
        heading: 'Individualized Treatment Planning',
        paragraphs: [
          'When breast cancer is diagnosed, treatment planning is tailored to the individual patient, considering tumor biology, clinical stage, and overall health. Surgical options are discussed openly alongside multidisciplinary care when needed.',
        ],
      },
    ],
    keyTakeaway:
      'Structured clinical evaluation, imaging, and biopsy provide clarity before any breast surgical decision is made.',
  },
  {
    slug: 'understanding-gastrointestinal-cancers',
    title: 'Understanding Gastrointestinal Cancers',
    category: 'Gastrointestinal Health',
    excerpt:
      'An overview of digestive system malignancies involving the esophagus, stomach, colon, and rectum, and how symptoms are investigated.',
    publishedDate: 'October 2026',
    readingTime: '6 min read',
    image: BLOG_IMAGE_4,
    imageAlt: 'Stomach and gastrointestinal cancer surgical care guide by Dr. M. Reazul Alam',
    sections: [
      {
        heading: 'What Are Gastrointestinal Cancers?',
        paragraphs: [
          'Gastrointestinal cancers include malignancies that arise along the digestive tract—such as the esophagus, stomach, small intestine, colon, and rectum—as well as closely related organs like the gallbladder, bile ducts, and pancreas.',
          'Each organ has distinct anatomy and symptoms, requiring specialized evaluation by clinicians experienced in gastrointestinal and hepatobiliary surgery.',
        ],
      },
      {
        heading: 'Symptoms That Merit Evaluation',
        paragraphs: [
          'Digestive symptoms are common in everyday life, but persistent or progressive symptoms should be assessed carefully:',
        ],
        bulletPoints: [
          'Progressive difficulty swallowing food or liquids',
          'Persistent upper abdominal discomfort or early fullness after small meals',
          'Unexplained iron-deficiency anemia or blood in stool',
          'Sustained change in bowel habits lasting several weeks',
          'Unexplained jaundice (yellowing of the eyes or skin)',
        ],
      },
      {
        heading: 'Role of Endoscopy, Imaging, and Surgery',
        paragraphs: [
          'Investigations such as upper GI endoscopy, colonoscopy, ultrasound, and CT imaging help establish an accurate diagnosis and clinical stage. Where surgery is indicated, careful anatomical planning guides the procedure.',
        ],
      },
    ],
    keyTakeaway:
      'Persistent digestive symptoms—especially difficulty swallowing, unexplained anemia, or sustained bowel changes—should be evaluated promptly.',
  },
  {
    slug: 'what-patients-should-know-before-surgery',
    title: 'What Patients Should Know Before Surgery',
    category: 'Patient Education',
    excerpt:
      'Practical guidance on preparing for a surgical consultation, questions to ask your surgeon, and organizing medical records.',
    publishedDate: 'September 2026',
    readingTime: '5 min read',
    image: BLOG_IMAGE_3,
    imageAlt: 'Breast cancer lymphatic clearance and pre-surgical planning guide',
    sections: [
      {
        heading: 'Preparing for Your Surgical Consultation',
        paragraphs: [
          'Facing a potential operation can feel overwhelming for both patients and families. Arriving at your consultation with organized records helps the surgeon review your case thoroughly and answer your questions clearly.',
        ],
        bulletPoints: [
          'Bring all prior diagnostic reports, imaging films or CDs, and biopsy/histopathology results',
          'Carry a complete list of current medications, including blood thinners or diabetes medicines',
          'Note any previous surgeries, allergies, or chronic medical conditions',
          'Consider bringing a trusted family member to help take notes during the discussion',
        ],
      },
      {
        heading: 'Important Questions to Ask',
        paragraphs: [
          'Clear communication is central to good surgical care. Patients should feel comfortable asking why a procedure is recommended, what pre-operative fitness tests are required, what alternatives exist, and how post-operative follow-up will be structured.',
        ],
      },
      {
        heading: 'Informed Decision-Making',
        paragraphs: [
          'Every surgical plan should be understood by the patient before proceeding. Responsible consultation ensures decisions are made with clarity, dignity, and realistic expectations.',
        ],
      },
    ],
    keyTakeaway:
      'Bringing organized diagnostic records and asking clear questions empowers patients to participate confidently in their surgical care.',
  },
  {
    slug: 'laparoscopic-surgery-minimally-invasive-techniques',
    title: 'Laparoscopic Surgery: Understanding Minimally Invasive Techniques',
    category: 'General Surgery',
    excerpt:
      'How endolaparoscopic and keyhole surgical approaches work, when they are suitable, and how surgeons determine the safest approach.',
    publishedDate: 'September 2026',
    readingTime: '5 min read',
    image: BLOG_IMAGE_5,
    imageAlt: 'Modern surgical oncology technology and minimally invasive care',
    sections: [
      {
        heading: 'What Is Laparoscopic Surgery?',
        paragraphs: [
          'Laparoscopic—or keyhole—surgery is a minimally invasive surgical technique in which the surgeon operates through small incisions using a slender camera (laparoscope) and specialized fine instruments.',
          'The camera projects a magnified view of internal organs onto a high-definition monitor, allowing precise visualization during appropriate procedures.',
        ],
      },
      {
        heading: 'When Is It Clinically Appropriate?',
        paragraphs: [
          'Minimally invasive techniques are widely used in suitable general surgical and selected oncological procedures. However, surgical safety and completeness always take priority over incision size.',
          'Whether a patient is best served by a laparoscopic approach or a conventional open operation depends on the specific condition, prior surgical history, anatomical factors, and clinical evaluation.',
        ],
      },
      {
        heading: 'Discussing Surgical Options',
        paragraphs: [
          'During consultation, your surgeon evaluates diagnostic findings to recommend the surgical technique most appropriate for your individual condition.',
        ],
      },
    ],
    keyTakeaway:
      'Endolaparoscopic surgery offers a minimally invasive option for selected conditions, guided always by clinical suitability and patient safety.',
  },
  {
    slug: 'common-symptoms-that-should-not-be-ignored',
    title: 'Common Symptoms That Should Not Be Ignored',
    category: 'Healthy Living',
    excerpt:
      'Understanding the difference between temporary everyday discomforts and persistent physical signs that deserve medical review.',
    publishedDate: 'August 2026',
    readingTime: '4 min read',
    image: BLOG_IMAGE_4,
    imageAlt: 'Gastrointestinal symptom awareness and specialist surgical guidance',
    sections: [
      {
        heading: 'Listening to Persistent Changes',
        paragraphs: [
          'Most minor aches and digestive upsets resolve within days. When a symptom persists for weeks, gradually worsens, or recurs repeatedly, seeking medical advice is a sensible step.',
        ],
      },
      {
        heading: 'Everyday Signs Worth Discussing with a Doctor',
        paragraphs: [
          'Patients often delay consultations out of busyness or anxiety. Consider scheduling an evaluation if you notice:',
        ],
        bulletPoints: [
          'A lump or swelling anywhere on the body that grows or persists',
          'A groin or abdominal wall bulge that appears when standing or coughing (possible hernia)',
          'Recurrent upper abdominal pain after meals',
          'Unexplained fatigue accompanied by pallor or weight loss',
        ],
      },
      {
        heading: 'Building Proactive Health Habits',
        paragraphs: [
          'Balanced nutrition, avoiding tobacco, staying physically active, and seeking timely medical assessment for persistent concerns form the cornerstone of responsible long-term health.',
        ],
      },
    ],
    keyTakeaway:
      'While most common symptoms have benign causes, persistent or worsening changes should always be assessed by a qualified physician.',
  },
  {
    slug: 'understanding-the-role-of-a-surgical-oncologist',
    title: 'Understanding the Role of a Surgical Oncologist',
    category: 'Surgical Oncology',
    excerpt:
      'How a specialist trained in both General Surgery and Surgical Oncology evaluates tumors, plans operations, and coordinates care.',
    publishedDate: 'August 2026',
    readingTime: '5 min read',
    image: BLOG_IMAGE_1,
    imageAlt: 'Surgical oncology consultation and treatment overview',
    sections: [
      {
        heading: 'What Does a Surgical Oncologist Do?',
        paragraphs: [
          'A Surgical Oncologist is a surgeon with advanced subspecialty training dedicated to the diagnosis, staging, and surgical management of benign and malignant tumors.',
          'Because cancer surgery requires careful attention to tumor margins, lymph node assessment, and preservation of organ function wherever safe, dedicated oncology training prepares the surgeon for complex clinical decision-making.',
        ],
      },
      {
        heading: 'Working Within Multidisciplinary Care',
        paragraphs: [
          'Modern cancer care often involves close coordination among surgical oncologists, medical oncologists, radiation oncologists, pathologists, and radiologists.',
          'Depending on the specific cancer type and stage, surgery may be the primary treatment, or it may be sequenced carefully before or after systemic therapy or radiotherapy.',
        ],
      },
      {
        heading: 'Beyond the Operation',
        paragraphs: [
          'Equally important is clear communication—helping patients and their families understand the diagnosis, surgical plan, and structured follow-up care with empathy and clarity.',
        ],
      },
    ],
    keyTakeaway:
      'A Surgical Oncologist combines advanced general surgical skill with specialized oncology training to plan precise, patient-centered cancer operations.',
  },
];

export function getBlogCategoryLabel(category: BlogCategory, lang: 'en' | 'bn'): string {
  return lang === 'bn' ? BLOG_CATEGORY_LABELS_BN[category] : category;
}

export function getBlogArticles(lang: 'en' | 'bn'): BlogArticle[] {
  if (lang === 'en') return BLOG_ARTICLES;
  return BLOG_ARTICLES.map((article) => {
    const bn = BLOG_TRANSLATIONS_BN[article.slug];
    if (!bn) return article;
    return {
      ...article,
      ...bn,
    };
  });
}

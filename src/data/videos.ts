export interface VideoReel {
  id: string;
  title: string;
  topic: string;
  embedUrl: string;
  sourceUrl: string;
  width: number;
  height: number;
}

export const VIDEO_REELS: VideoReel[] = [
  {
    id: 'reel-1061733429912301',
    title: 'Surgical Oncology & Patient Awareness Reel',
    topic: 'Cancer Awareness',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fweb.facebook.com%2Freel%2F1061733429912301%2F&show_text=false&width=267&t=0',
    sourceUrl: 'https://web.facebook.com/reel/1061733429912301/',
    width: 267,
    height: 476,
  },
  {
    id: 'reel-1029840106809624',
    title: 'Clinical Guidance & Early Evaluation Reel',
    topic: 'Patient Education',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fweb.facebook.com%2Freel%2F1029840106809624%2F&show_text=false&width=267&t=0',
    sourceUrl: 'https://web.facebook.com/reel/1029840106809624/',
    width: 267,
    height: 476,
  },
];

export const VIDEO_REELS_BN: VideoReel[] = [
  {
    ...VIDEO_REELS[0],
    title: 'ক্যান্সার সার্জারি ও রোগী সচেতনতা ভিডিও',
    topic: 'ক্যান্সার সচেতনতা',
  },
  {
    ...VIDEO_REELS[1],
    title: 'প্রাথমিক পরীক্ষা ও চিকিৎসা পরামর্শ ভিডিও',
    topic: 'স্বাস্থ্য শিক্ষা',
  },
];

export function getVideoReels(lang: 'en' | 'bn'): VideoReel[] {
  return lang === 'bn' ? VIDEO_REELS_BN : VIDEO_REELS;
}

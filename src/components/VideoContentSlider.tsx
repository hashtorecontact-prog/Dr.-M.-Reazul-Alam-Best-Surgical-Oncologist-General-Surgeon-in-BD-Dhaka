import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { getVideoReels } from '../data/videos';
import { FacebookReelEmbed } from './FacebookReelEmbed';
import { useLanguage } from '../context/LanguageContext';

export function VideoContentSlider() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { language, t } = useLanguage();
  const reels = getVideoReels(language);

  const scrollToSlide = (index: number) => {
    const bounded = Math.max(0, Math.min(index, reels.length - 1));
    setActiveIndex(bounded);

    const container = trackRef.current;
    if (!container) return;
    const child = container.children[bounded] as HTMLElement | undefined;
    if (child) {
      container.scrollTo({
        left: child.offsetLeft - container.offsetLeft,
        behavior: 'smooth',
      });
    }
  };

  const handleScroll = () => {
    const container = trackRef.current;
    if (!container) return;
    const cardWidth = 230;
    const nextIndex = Math.round(container.scrollLeft / cardWidth);
    const bounded = Math.max(0, Math.min(nextIndex, reels.length - 1));
    if (bounded !== activeIndex) {
      setActiveIndex(bounded);
    }
  };

  return (
    <section className="py-12 lg:py-16 bg-white border-t border-[#ECE8F0]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Compact Intro & Slider Controls */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#7545A6]">
              {t('Video Awareness', 'ভিডিও সচেতনতা')}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#20202B] text-balance">
              {t(
                'Short Medical & Oncology Video Insights',
                'স্বল্পদৈর্ঘ্য স্বাস্থ্য ও ক্যান্সার সচেতনতা ভিডিও'
              )}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#6B6874]">
              {t(
                'Brief patient education reels by Dr. M. Reazul Alam covering cancer awareness, early signs, and surgical guidance.',
                'ডা. এম. রিয়াজুল আলমের ক্যান্সার সচেতনতা, প্রাথমিক লক্ষণ ও সার্জারি বিষয়ক সংক্ষিপ্ত স্বাস্থ্য পরামর্শ ভিডিও।'
              )}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    scrollToSlide(
                      activeIndex === 0 ? reels.length - 1 : activeIndex - 1
                    )
                  }
                  aria-label={t('Previous video', 'আগের ভিডিও')}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8DDF2] bg-[#FAF9FC] text-[#48266D] transition-colors hover:bg-[#F1EAF8] hover:border-[#7545A6]/40"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    scrollToSlide((activeIndex + 1) % reels.length)
                  }
                  aria-label={t('Next video', 'পরের ভিডিও')}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8DDF2] bg-[#FAF9FC] text-[#48266D] transition-colors hover:bg-[#F1EAF8] hover:border-[#7545A6]/40"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div
                className="flex items-center gap-1.5 px-1"
                aria-label={t('Video slide indicators', 'ভিডিও স্লাইড সূচক')}
              >
                {reels.map((reel, index) => (
                  <button
                    key={reel.id}
                    type="button"
                    onClick={() => scrollToSlide(index)}
                    aria-label={t(`Go to video ${index + 1}`, `${index + 1} নম্বর ভিডিও দেখুন`)}
                    aria-current={activeIndex === index ? 'true' : undefined}
                    className={`h-2 rounded-full transition-all duration-200 ${
                      activeIndex === index
                        ? 'w-5 bg-[#7545A6]'
                        : 'w-2 bg-[#E8DDF2] hover:bg-[#7545A6]/50'
                    }`}
                  />
                ))}
              </div>

              <Link
                to="/blogs#videos"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7545A6] hover:text-[#48266D] transition-colors whitespace-nowrap ml-auto sm:ml-2"
              >
                <span>{t('View in Blogs', 'ব্লগে দেখুন')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Compact Horizontal Video Slider */}
          <div className="lg:col-span-7 min-w-0">
            <div
              ref={trackRef}
              onScroll={handleScroll}
              className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth lg:justify-end"
            >
              {reels.map((video, index) => (
                <div key={video.id} className="snap-start shrink-0">
                  <FacebookReelEmbed
                    video={video}
                    size="compact"
                    className={
                      activeIndex === index
                        ? 'border-[#7545A6]/50 ring-2 ring-[#7545A6]/20'
                        : ''
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

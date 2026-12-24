import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, PlayCircle, Search } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EditorialImage } from '../components/EditorialImage';
import { FacebookReelEmbed } from '../components/FacebookReelEmbed';
import {
  BLOG_CATEGORIES,
  getBlogArticles,
  getBlogCategoryLabel,
  type BlogCategory,
} from '../data/blogs';
import { getVideoReels } from '../data/videos';
import { getMedicalDisclaimer } from '../data/treatments';
import { useLanguage } from '../context/LanguageContext';

export function BlogsPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const [isSliderPaused, setIsSliderPaused] = useState(false);

  const { language, t } = useLanguage();
  const articles = useMemo(() => getBlogArticles(language), [language]);
  const reels = useMemo(() => getVideoReels(language), [language]);
  const disclaimer = getMedicalDisclaimer(language);

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === 'All' || article.category === selectedCategory;
      const categoryLabel = getBlogCategoryLabel(article.category, language).toLowerCase();
      const matchesQuery =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query) ||
        categoryLabel.includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [articles, language, selectedCategory, searchQuery]);

  useEffect(() => {
    setActiveSlide(0);
    setSlideDirection(1);
  }, [selectedCategory, searchQuery]);

  useEffect(() => {
    if (filteredArticles.length <= 1 || isSliderPaused) return;
    const timer = window.setInterval(() => {
      setSlideDirection(1);
      setActiveSlide((prev) => (prev + 1) % filteredArticles.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [filteredArticles.length, isSliderPaused]);

  const safeSlideIndex =
    filteredArticles.length > 0 ? activeSlide % filteredArticles.length : 0;
  const activeSlideArticle = filteredArticles[safeSlideIndex] ?? null;
  const gridArticles = filteredArticles.length > 1 ? filteredArticles : [];

  const goToSlide = (nextIndex: number, direction: number) => {
    if (filteredArticles.length <= 1) return;
    const total = filteredArticles.length;
    const normalized = ((nextIndex % total) + total) % total;
    setSlideDirection(direction);
    setActiveSlide(normalized);
  };

  return (
    <>
      <SeoHead
        title={t(
          'Cancer & Surgical Health Blogs | Best Surgical Oncologist in Dhaka, Bangladesh',
          'ক্যান্সার সচেতনতা ও স্বাস্থ্য ব্লগ | ডা. এম. রিয়াজুল আলম — ঢাকা, বাংলাদেশ'
        )}
        description={t(
          'Educational cancer awareness articles and health video reels by Dr. M. Reazul Alam, Senior Consultant Surgical Oncologist in Dhaka, Bangladesh.',
          'ক্যান্সার সচেতনতা, দ্রুত রোগ নির্ণয়, স্তন স্বাস্থ্য, পরিপাকতন্ত্রের ক্যান্সার, মিনিম্যালি ইনভেসিভ সার্জারি ও স্বাস্থ্য ভিডিও।'
        )}
        keywords="Cancer Awareness Bangladesh, Surgical Oncology Blog Dhaka, Best Cancer Surgeon in Dhaka, Breast Cancer Awareness Bangladesh, Gastrointestinal Cancer Dhaka, Dr. M. Reazul Alam"
        jsonLd={{
          '@type': 'CollectionPage',
          name: 'Medical Insights & Health Awareness — Dr. M. Reazul Alam',
          inLanguage: language === 'bn' ? 'bn' : 'en',
        }}
      />

      {/* Page Header */}
      <section className="bg-gradient-to-b from-[#FAF9FC] to-white pt-12 pb-10 lg:pt-16 lg:pb-12 border-b border-[#ECE8F0]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl space-y-3"
          >
            <p className="text-xs font-semibold tracking-[0.14em] text-[#7545A6]">
              {t('Patient Education Library', 'রোগী সচেতনতা লাইব্রেরি')}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#20202B] text-balance">
              {t(
                'Medical Insights & Health Awareness',
                'স্বাস্থ্য পরামর্শ ও ক্যান্সার সচেতনতা'
              )}
            </h1>
            <p className="text-base sm:text-lg text-[#6B6874] leading-relaxed">
              {t(
                'Knowledge that empowers better health decisions.',
                'সঠিক জ্ঞান আপনাকে ও আপনার পরিবারকে ভালো স্বাস্থ্য সিদ্ধান্ত নিতে সহায়তা করে।'
              )}
            </p>
          </motion.div>

          {/* Filter & Search Bar */}
          <div className="mt-8 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative w-full md:max-w-sm">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B6874]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t(
                    'Search articles by topic...',
                    'বিষয় লিখে প্রবন্ধ খুঁজুন...'
                  )}
                  aria-label={t('Search medical articles', 'স্বাস্থ্য প্রবন্ধ খুঁজুন')}
                  className="w-full rounded-xl border border-[#ECE8F0] bg-white pl-10 pr-4 py-2.5 text-sm text-[#20202B] placeholder:text-[#6B6874] focus:border-[#7545A6] focus:outline-none focus:ring-2 focus:ring-[#7545A6]/20"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#videos"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8DDF2] bg-white px-3 py-1.5 text-xs font-semibold text-[#48266D] hover:bg-[#F1EAF8] hover:border-[#7545A6]/40 transition-colors"
                >
                  <PlayCircle className="h-3.5 w-3.5 text-[#7545A6]" aria-hidden="true" />
                  <span>
                    {t(`Watch Video Reels (${reels.length})`, `ভিডিও রিলস দেখুন (${reels.length})`)}
                  </span>
                </a>
                <p className="text-xs text-[#6B6874] tabular-nums">
                  {t(
                    `Showing ${filteredArticles.length} of ${articles.length} articles`,
                    `${articles.length}টি প্রবন্ধের মধ্যে ${filteredArticles.length}টি দেখানো হচ্ছে`
                  )}
                </p>
              </div>
            </div>

            {/* Interactive Category Filter Buttons */}
            <div
              role="group"
              aria-label={t('Filter articles by medical category', 'বিষয় অনুযায়ী প্রবন্ধ বাছাই করুন')}
              className="flex flex-wrap items-center gap-1.5"
            >
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  selectedCategory === 'All'
                    ? 'bg-[#7545A6] text-white'
                    : 'border border-[#ECE8F0] bg-white text-[#6B6874] hover:text-[#20202B] hover:bg-[#FAF9FC]'
                }`}
              >
                {t('All Topics', 'সব বিষয়')}
              </button>
              {BLOG_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    selectedCategory === category
                      ? 'bg-[#7545A6] text-white'
                      : 'border border-[#ECE8F0] bg-white text-[#6B6874] hover:text-[#20202B] hover:bg-[#FAF9FC]'
                  }`}
                >
                  {getBlogCategoryLabel(category, language)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Articles Feed */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Featured Article Slider */}
          {activeSlideArticle && (
            <div
              className="space-y-4"
              onMouseEnter={() => setIsSliderPaused(true)}
              onMouseLeave={() => setIsSliderPaused(false)}
              onFocus={() => setIsSliderPaused(true)}
              onBlur={() => setIsSliderPaused(false)}
            >
              <div className="relative overflow-hidden rounded-2xl border border-[#ECE8F0] bg-[#FAF9FC] transition-colors duration-200 hover:border-[#7545A6]/40">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.article
                    key={activeSlideArticle.slug}
                    initial={{ opacity: 0, x: slideDirection >= 0 ? 28 : -28 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: slideDirection >= 0 ? -28 : 28 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="group grid grid-cols-1 lg:grid-cols-12"
                  >
                    <div className="lg:col-span-6 overflow-hidden bg-[#FAF9FC] p-3 flex items-center justify-center aspect-[4/4] lg:aspect-auto lg:min-h-[380px]">
                      <EditorialImage
                        src={activeSlideArticle.image}
                        alt={activeSlideArticle.imageAlt}
                        titleFallback={activeSlideArticle.title}
                        className="max-h-[420px] w-full object-contain rounded-xl transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>

                    <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center space-y-4">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6B6874] tabular-nums">
                        <span className="font-semibold text-[#7545A6]">
                          {getBlogCategoryLabel(activeSlideArticle.category, language)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{activeSlideArticle.publishedDate}</span>
                        <span aria-hidden="true">·</span>
                        <span>{activeSlideArticle.readingTime}</span>
                      </div>

                      <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#20202B] group-hover:text-[#48266D] transition-colors text-balance">
                        <Link to={`/blogs/${activeSlideArticle.slug}`}>
                          {activeSlideArticle.title}
                        </Link>
                      </h2>

                      <p className="text-base leading-relaxed text-[#6B6874]">
                        {activeSlideArticle.excerpt}
                      </p>

                      <div className="pt-2">
                        <Link
                          to={`/blogs/${activeSlideArticle.slug}`}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#7545A6] hover:text-[#48266D] transition-colors"
                        >
                          <span>{t('Read Full Article', 'সম্পূর্ণ প্রবন্ধ পড়ুন')}</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                </AnimatePresence>
              </div>

              {filteredArticles.length > 1 && (
                <div className="flex flex-wrap items-center justify-between gap-4 px-1">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => goToSlide(safeSlideIndex - 1, -1)}
                      aria-label={t('Previous article', 'আগের প্রবন্ধ')}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8DDF2] bg-white text-[#48266D] transition-colors hover:bg-[#F1EAF8] hover:border-[#7545A6]/40"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => goToSlide(safeSlideIndex + 1, 1)}
                      aria-label={t('Next article', 'পরের প্রবন্ধ')}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8DDF2] bg-white text-[#48266D] transition-colors hover:bg-[#F1EAF8] hover:border-[#7545A6]/40"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="ml-1 text-xs font-semibold text-[#6B6874] tabular-nums">
                      {String(safeSlideIndex + 1).padStart(2, '0')} /{' '}
                      {String(filteredArticles.length).padStart(2, '0')}
                    </span>
                  </div>

                  <div
                    className="flex items-center gap-1.5"
                    aria-label={t('Article slide indicators', 'প্রবন্ধ স্লাইড সূচক')}
                  >
                    {filteredArticles.map((article, idx) => (
                      <button
                        key={article.slug}
                        type="button"
                        onClick={() =>
                          goToSlide(idx, idx >= safeSlideIndex ? 1 : -1)
                        }
                        aria-label={t(
                          `Show article ${idx + 1}: ${article.title}`,
                          `${idx + 1} নম্বর প্রবন্ধ দেখুন: ${article.title}`
                        )}
                        aria-current={safeSlideIndex === idx ? 'true' : undefined}
                        className={`h-2 rounded-full transition-all duration-200 ${
                          safeSlideIndex === idx
                            ? 'w-6 bg-[#7545A6]'
                            : 'w-2 bg-[#E8DDF2] hover:bg-[#7545A6]/50'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Grid Articles */}
          {filteredArticles.length === 0 ? (
            <div className="rounded-2xl border border-[#ECE8F0] bg-[#FAF9FC] p-10 text-center space-y-3">
              <p className="font-display text-lg font-bold text-[#20202B]">
                {t('No matching articles found', 'কোনো প্রবন্ধ খুঁজে পাওয়া যায়নি')}
              </p>
              <p className="text-sm text-[#6B6874]">
                {t(
                  'Try clearing your search filter or selecting a different category.',
                  'সার্চ ফিল্টার মুছে ফেলুন অথবা অন্য একটি বিভাগ নির্বাচন করে দেখুন।'
                )}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="inline-flex items-center justify-center rounded-lg bg-[#7545A6] px-4 py-2 text-sm font-semibold text-white hover:bg-[#48266D] transition-colors"
              >
                {t('Reset Filters', 'ফিল্টার রিসেট করুন')}
              </button>
            </div>
          ) : gridArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {gridArticles.map((article, idx) => (
                <motion.article
                  key={article.slug}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#ECE8F0] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7545A6]/40 hover:shadow-[0_12px_30px_rgba(72,38,109,0.06)]"
                >
                  <Link
                    to={`/blogs/${article.slug}`}
                    className="flex aspect-[4/4] items-center justify-center overflow-hidden bg-[#FAF9FC] p-3"
                  >
                    <EditorialImage
                      src={article.image}
                      alt={article.imageAlt}
                      titleFallback={article.title}
                      className="h-full w-full object-contain rounded-lg transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#6B6874] tabular-nums">
                        <span className="font-semibold text-[#7545A6]">
                          {getBlogCategoryLabel(article.category, language)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{article.publishedDate}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readingTime}</span>
                      </div>

                      <h3 className="font-display text-lg font-bold leading-snug text-[#20202B] group-hover:text-[#48266D] transition-colors">
                        <Link to={`/blogs/${article.slug}`}>{article.title}</Link>
                      </h3>

                      <p className="text-sm leading-relaxed text-[#6B6874]">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#ECE8F0]">
                      <Link
                        to={`/blogs/${article.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7545A6] hover:text-[#48266D] transition-colors"
                      >
                        <span>{t('Read More', 'আরও পড়ুন')}</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : null}

          {/* Editorial & Medical Review Notice */}
          <div className="rounded-2xl border border-[#ECE8F0] bg-[#FAF9FC] p-6 text-xs sm:text-sm text-[#6B6874] leading-relaxed">
            <span className="font-semibold text-[#20202B]">
              {t('Medical Content Notice: ', 'স্বাস্থ্য তথ্য বিজ্ঞপ্তি: ')}
            </span>
            {disclaimer}{' '}
            {t(
              'Articles are prepared for patient awareness and reviewed prior to clinical publication.',
              'এই প্রবন্ধগুলো রোগী ও পরিবারের স্বাস্থ্য সচেতনতার জন্য প্রস্তুত ও পর্যালোচিত।'
            )}
          </div>
        </div>
      </section>

      {/* Video Insights & Health Reels */}
      <section
        id="videos"
        className="py-14 lg:py-20 bg-[#FAF9FC] border-t border-[#ECE8F0] scroll-mt-20"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#7545A6]">
              {t('Video Education', 'ভিডিও সচেতনতা')}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#20202B] text-balance">
              {t(
                'Patient Awareness Video Reels',
                'স্বাস্থ্য সচেতনতামূলক ভিডিও রিলস'
              )}
            </h2>
            <p className="text-sm sm:text-base text-[#6B6874] leading-relaxed">
              {t(
                'Short educational video guidance from Dr. M. Reazul Alam on cancer awareness, early symptoms, and surgical consultation.',
                'ক্যান্সার সচেতনতা, প্রাথমিক লক্ষণ ও সার্জিক্যাল পরামর্শ নিয়ে ডা. এম. রিয়াজুল আলমের সংক্ষিপ্ত শিক্ষামূলক ভিডিও।'
              )}
            </p>
          </div>

          <div className="flex flex-wrap justify-center sm:justify-start gap-7">
            {reels.map((video) => (
              <FacebookReelEmbed key={video.id} video={video} size="standard" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

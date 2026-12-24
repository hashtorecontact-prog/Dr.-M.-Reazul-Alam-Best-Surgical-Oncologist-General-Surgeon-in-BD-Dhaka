import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EditorialImage } from '../components/EditorialImage';
import { getBlogArticles, getBlogCategoryLabel } from '../data/blogs';
import { getMedicalDisclaimer } from '../data/treatments';
import { buildWhatsAppAppointmentLink, getDoctorProfile } from '../data/doctorProfile';
import { useLanguage } from '../context/LanguageContext';

export function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { language, t } = useLanguage();
  const articles = getBlogArticles(language);
  const article = articles.find((item) => item.slug === slug);
  const profile = getDoctorProfile(language);
  const disclaimer = getMedicalDisclaimer(language);

  if (!article) {
    return (
      <>
        <SeoHead
          title={t(
            'Article Not Found | Dr. M. Reazul Alam',
            'প্রবন্ধ পাওয়া যায়নি | ডা. এম. রিয়াজুল আলম'
          )}
          description={t(
            'The requested medical article could not be found.',
            'অনুসন্ধানকৃত স্বাস্থ্য প্রবন্ধটি পাওয়া যায়নি।'
          )}
        />
        <section className="py-20 bg-white">
          <div className="mx-auto max-w-xl px-4 text-center space-y-5">
            <h1 className="font-display text-3xl font-bold text-[#20202B]">
              {t('Article Not Found', 'প্রবন্ধটি পাওয়া যায়নি')}
            </h1>
            <p className="text-base text-[#6B6874]">
              {t(
                'The educational article you are looking for may have moved. Explore all health awareness articles below.',
                'আপনি যে প্রবন্ধটি খুঁজছেন তা হয়তো সরানো হয়েছে। নিচে ক্লিক করে সব স্বাস্থ্য সচেতনতামূলক প্রবন্ধ দেখুন।'
              )}
            </p>
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 rounded-xl bg-[#7545A6] px-5 py-3 text-sm font-semibold text-white hover:bg-[#48266D] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{t('Back to Medical Blogs', 'সব ব্লগে ফিরে যান')}</span>
            </Link>
          </div>
        </section>
      </>
    );
  }

  const relatedArticles = articles.filter((item) => item.slug !== article.slug).slice(0, 3);

  return (
    <>
      <SeoHead
        title={`${article.title} | ${profile.name}`}
        description={article.excerpt}
        keywords={`${article.category}, Surgical Oncologist in Dhaka, Cancer Surgeon in Bangladesh, ${profile.name}`}
        ogType="article"
        ogImage={article.image}
        jsonLd={{
          '@type': 'Article',
          headline: article.title,
          description: article.excerpt,
          image: article.image,
          inLanguage: language === 'bn' ? 'bn' : 'en',
          author: {
            '@type': 'Physician',
            name: 'Dr. M. Reazul Alam',
          },
          publisher: {
            '@type': 'Person',
            name: 'Dr. M. Reazul Alam',
          },
        }}
      />

      <article className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
          <Link
            to="/blogs"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7545A6] hover:text-[#48266D] transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t('Back to All Articles', 'সব প্রবন্ধে ফিরে যান')}</span>
          </Link>

          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#6B6874] tabular-nums">
              <span className="font-semibold text-[#7545A6]">
                {getBlogCategoryLabel(article.category, language)}
              </span>
              <span aria-hidden="true">·</span>
              <span>{article.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readingTime}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#20202B] leading-[1.18] text-balance">
              {article.title}
            </h1>

            <p className="text-base sm:text-lg text-[#6B6874] leading-relaxed">
              {article.excerpt}
            </p>

            <div className="pt-2 border-t border-[#ECE8F0] text-sm text-[#6B6874]">
              {t('Educational Guide', 'স্বাস্থ্য নির্দেশিকা')} ·{' '}
              <span className="font-semibold text-[#20202B]">
                {profile.name}
              </span>{' '}
              ({profile.credentialsLine})
            </div>
          </header>

          <div className="mt-8 overflow-hidden rounded-2xl border border-[#ECE8F0] bg-[#FAF9FC] p-4 flex items-center justify-center">
            <EditorialImage
              src={article.image}
              alt={article.imageAlt}
              titleFallback={article.title}
              className="max-h-[560px] w-auto object-contain rounded-xl"
            />
          </div>

          <div className="mt-10 space-y-9 max-w-prose">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#20202B]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, pIndex) => (
                  <p
                    key={pIndex}
                    className="text-base sm:text-[17px] leading-[1.78] text-[#20202B]/90"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bulletPoints && (
                  <ul className="space-y-2.5 pt-1">
                    {section.bulletPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-base leading-relaxed text-[#20202B]/90"
                      >
                        <CheckCircle2
                          className="h-5 w-5 text-[#7545A6] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Key Takeaway Card */}
            <div className="rounded-2xl border border-[#E8DDF2] bg-[#FAF9FC] p-6 sm:p-7 space-y-2">
              <p className="font-display text-sm font-bold text-[#48266D]">
                {t('Key Clinical Takeaway', 'মূল সারসংক্ষেপ')}
              </p>
              <p className="text-base leading-relaxed text-[#20202B]">
                {article.keyTakeaway}
              </p>
            </div>

            {/* Disclaimer */}
            <p className="border-t border-[#ECE8F0] pt-6 text-xs sm:text-sm leading-relaxed text-[#6B6874]">
              {disclaimer}
            </p>
          </div>

          {/* Consultation Prompt */}
          <div className="mt-12 rounded-2xl bg-gradient-to-br from-[#48266D] to-[#7545A6] p-7 sm:p-9 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="font-display text-xl sm:text-2xl font-bold">
                {t(
                  'Have Questions About a Symptom or Diagnosis?',
                  'কোনো লক্ষণ বা রিপোর্ট নিয়ে প্রশ্ন আছে?'
                )}
              </h2>
              <p className="text-sm text-[#EDE6F5]">
                {t(
                  'Arrange an in-person consultation at Al-Manar Hospital or Janoseba Hospital & Diagnostic Centre, Dhaka.',
                  'সরাসরি পরামর্শের জন্য ঢাকার আল-মানার হাসপাতাল অথবা জনসেবা হাসপাতাল অ্যান্ড ডায়াগনস্টিক সেন্টারে যোগাযোগ করুন।'
                )}
              </p>
            </div>
            <a
              href={buildWhatsAppAppointmentLink(
                `Hello, I read the article "${article.title}" and would like to arrange a consultation with Dr. M. Reazul Alam.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#48266D] hover:bg-[#FAF9FC] transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4 text-[#7545A6]" aria-hidden="true" />
              <span>{t('Book via WhatsApp', 'হোয়াটসঅ্যাপে বুক করুন')}</span>
            </a>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="py-14 bg-[#FAF9FC] border-t border-[#ECE8F0]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#20202B] mb-7">
            {t('More Health Awareness Articles', 'আরও স্বাস্থ্য সচেতনতামূলক প্রবন্ধ')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedArticles.map((item) => (
              <Link
                key={item.slug}
                to={`/blogs/${item.slug}`}
                className="group rounded-2xl border border-[#ECE8F0] bg-white p-6 flex flex-col justify-between space-y-4 hover:border-[#7545A6]/40 transition-colors"
              >
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#7545A6]">
                    {getBlogCategoryLabel(item.category, language)} · {item.readingTime}
                  </p>
                  <h3 className="font-display text-base font-bold text-[#20202B] group-hover:text-[#48266D] leading-snug">
                    {item.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7545A6]">
                  <span>{t('Read Article', 'প্রবন্ধ পড়ুন')}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

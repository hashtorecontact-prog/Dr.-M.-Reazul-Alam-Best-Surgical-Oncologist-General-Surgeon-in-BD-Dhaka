import { Link } from 'react-router-dom';
import { ArrowLeft, CalendarCheck } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { useLanguage } from '../context/LanguageContext';

export function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <>
      <SeoHead
        title={t(
          'Page Not Found | Dr. M. Reazul Alam',
          'পৃষ্ঠাটি পাওয়া যায়নি | ডা. এম. রিয়াজুল আলম'
        )}
        description={t(
          'The requested page could not be found. Return to Dr. M. Reazul Alam\'s medical practice website.',
          'অনুসন্ধানকৃত পৃষ্ঠাটি পাওয়া যায়নি। ডা. এম. রিয়াজুল আলমের ওয়েবসাইটের মূল পাতায় ফিরে যান।'
        )}
      />
      <section className="py-24 lg:py-32 bg-white">
        <div className="mx-auto max-w-xl px-4 text-center space-y-6">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#7545A6]">
            {t('404 · Page Not Found', '৪০৪ · পৃষ্ঠাটি পাওয়া যায়নি')}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#20202B]">
            {t('We couldn’t find that page.', 'পৃষ্ঠাটি খুঁজে পাওয়া যায়নি।')}
          </h1>
          <p className="text-base text-[#6B6874] leading-relaxed">
            {t(
              'The link you followed may be outdated or moved. You can return to the homepage or go directly to chamber consultation details.',
              'আপনি যে লিংকটি খুলেছেন তা হয়তো পরিবর্তন হয়েছে। হোমপেজে ফিরে যান অথবা সরাসরি চেম্বার ও পরামর্শের তথ্য দেখুন।'
            )}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl bg-[#7545A6] px-5 py-3 text-sm font-semibold text-white hover:bg-[#48266D] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{t('Return Home', 'হোমে ফিরে যান')}</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-[#ECE8F0] bg-[#FAF9FC] px-5 py-3 text-sm font-semibold text-[#48266D] hover:bg-[#F1EAF8] transition-colors"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>{t('Contact & Chambers', 'যোগাযোগ ও চেম্বার')}</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

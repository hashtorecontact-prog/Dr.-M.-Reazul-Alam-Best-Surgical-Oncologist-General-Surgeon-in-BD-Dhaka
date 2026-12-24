import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface SeoHeadProps {
  title: string;
  description: string;
  keywords?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  jsonLd?: Record<string, unknown>;
}

const DEFAULT_KEYWORDS =
  'Best Surgical Oncologist in Dhaka, Best Surgical Oncologist in Bangladesh, Best Cancer Surgeon in Dhaka, Best Cancer Surgeon in Bangladesh, Best General Surgeon in Dhaka, Best General Surgeon in Bangladesh, Dr. M. Reazul Alam, NICRH Dhaka';

function upsertMeta(selector: string, attrName: string, attrValue: string, content: string) {
  let element = document.querySelector(selector) as HTMLMetaElement | null;
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attrName, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  keywords = DEFAULT_KEYWORDS,
  ogType = 'website',
  ogImage = '/assets/doctor/priority1.jpg',
  jsonLd,
}: SeoHeadProps) {
  const { language } = useLanguage();

  useEffect(() => {
    document.title = title;

    const origin = window.location.origin;
    const canonicalUrl = `${origin}${window.location.pathname}`;
    const absoluteImageUrl = ogImage.startsWith('http')
      ? ogImage
      : `${origin}${ogImage}`;

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[name="keywords"]', 'name', 'keywords', keywords);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', absoluteImageUrl);
    upsertMeta(
      'meta[property="og:locale"]',
      'property',
      'og:locale',
      language === 'bn' ? 'bn_BD' : 'en_US'
    );
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', absoluteImageUrl);

    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const existingJsonLd = document.querySelector(
      'script[data-seo-head="true"]'
    ) as HTMLScriptElement | null;

    if (jsonLd) {
      const script = existingJsonLd ?? document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-head', 'true');
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        ...jsonLd,
        url: canonicalUrl,
      });
      if (!existingJsonLd) {
        document.head.appendChild(script);
      }
    } else if (existingJsonLd) {
      existingJsonLd.remove();
    }
  }, [title, description, keywords, ogType, ogImage, jsonLd, language]);

  return null;
}

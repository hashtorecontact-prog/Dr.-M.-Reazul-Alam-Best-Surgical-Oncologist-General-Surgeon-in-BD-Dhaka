import { ExternalLink, PlayCircle } from 'lucide-react';
import type { VideoReel } from '../data/videos';
import { useLanguage } from '../context/LanguageContext';

interface FacebookReelEmbedProps {
  video: VideoReel;
  size?: 'compact' | 'standard';
  className?: string;
}

export function FacebookReelEmbed({
  video,
  size = 'standard',
  className = '',
}: FacebookReelEmbedProps) {
  const isCompact = size === 'compact';
  const { t } = useLanguage();

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border border-[#ECE8F0] bg-white transition-all duration-200 hover:border-[#7545A6]/40 hover:shadow-[0_12px_30px_rgba(72,38,109,0.07)] ${
        isCompact ? 'w-[214px] shrink-0' : 'w-full max-w-[299px]'
      } ${className}`}
    >
      <div
        className={`relative mx-auto overflow-hidden bg-[#FAF9FC] ${
          isCompact
            ? 'w-[214px] h-[381px]'
            : 'mt-4 w-[267px] h-[476px] rounded-xl border border-[#ECE8F0]'
        }`}
      >
        <iframe
          src={video.embedUrl}
          title={video.title}
          width={video.width}
          height={video.height}
          loading="lazy"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className={`block border-0 overflow-hidden ${
            isCompact ? 'w-[267px] h-[476px] origin-top-left scale-[0.8015]' : 'w-[267px] h-[476px]'
          }`}
        />
      </div>

      <div
        className={`flex flex-1 flex-col justify-between gap-2 border-t border-[#ECE8F0] bg-white ${
          isCompact ? 'p-3' : 'mt-4 p-4'
        }`}
      >
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#7545A6]">
            <PlayCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{video.topic}</span>
          </div>
          <h3
            className={`font-display font-bold text-[#20202B] leading-snug ${
              isCompact ? 'text-xs line-clamp-2' : 'text-sm'
            }`}
          >
            {video.title}
          </h3>
        </div>

        <a
          href={video.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#6B6874] hover:text-[#7545A6] transition-colors w-fit"
        >
          <span>{t('Watch on Facebook', 'ফেসবুকে দেখুন')}</span>
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

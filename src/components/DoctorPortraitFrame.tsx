import { useState } from 'react';
import { Award, Building2, ShieldCheck } from 'lucide-react';
import { getDoctorProfile } from '../data/doctorProfile';
import { useLanguage } from '../context/LanguageContext';

interface DoctorPortraitFrameProps {
  variant: 'hero' | 'about';
  className?: string;
}

export function DoctorPortraitFrame({ variant, className = '' }: DoctorPortraitFrameProps) {
  const [imageAvailable, setImageAvailable] = useState(true);
  const { language, t } = useLanguage();
  const profile = getDoctorProfile(language);

  const src =
    variant === 'hero'
      ? '/assets/doctor/priority1.jpg'
      : '/assets/doctor/priority2.jpg';

  const altText =
    variant === 'hero'
      ? t(
          'Dr. M. Reazul Alam, Senior Consultant Surgical Oncologist & General Surgeon in white coat',
          'ডা. এম. রিয়াজুল আলম, সিনিয়র কনসালটেন্ট সার্জিক্যাল অনকোলজিস্ট ও জেনারেল সার্জন'
        )
      : t(
          'Dr. M. Reazul Alam, Senior Consultant Surgical Oncologist & General Surgeon',
          'ডা. এম. রিয়াজুল আলম, সিনিয়র কনসালটেন্ট সার্জিক্যাল অনকোলজিস্ট ও জেনারেল সার্জন'
        );

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-[#E8DDF2] bg-gradient-to-br from-[#FAF9FC] via-white to-[#F1EAF8] shadow-[0_20px_50px_rgba(72,38,109,0.08)] ${className}`}
    >
      {imageAvailable && (
        <div className="relative h-full w-full aspect-square bg-white">
          <img
            src={src}
            alt={altText}
            referrerPolicy="no-referrer"
            onError={() => setImageAvailable(false)}
            className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#48266D]/10 to-transparent"
          />
        </div>
      )}

      {!imageAvailable && (
        <div className="relative flex h-full min-h-[380px] lg:min-h-[440px] w-full flex-col justify-between p-7 sm:p-9">
          <div className="relative flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7545A6]">
                {variant === 'hero'
                  ? t('Surgical Oncology & General Surgery', 'সার্জিক্যাল অনকোলজি ও জেনারেল সার্জারি')
                  : t('Consultant Dossier', 'চিকিৎসক পরিচিতি')}
              </p>
              <p className="text-xs text-[#6B6874]">{t('Dhaka, Bangladesh', 'ঢাকা, বাংলাদেশ')}</p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E8DDF2] bg-white shadow-xs">
              <ShieldCheck className="h-5 w-5 text-[#7545A6]" aria-hidden="true" />
            </div>
          </div>

          <div className="relative my-8 flex flex-col items-center text-center">
            <div className="relative flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-full border border-[#C7A45C]/45 bg-white shadow-[0_12px_32px_rgba(72,38,109,0.1)]">
              <div className="flex h-24 w-24 sm:h-28 sm:w-28 flex-col items-center justify-center rounded-full border border-[#E8DDF2] bg-gradient-to-b from-[#FAF9FC] to-[#F1EAF8]">
                <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#48266D]">
                  MRA
                </span>
                <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#C7A45C]">
                  NICRH
                </span>
              </div>
            </div>

            <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-[#20202B]">
              {profile.name}
            </h3>
            <p className="mt-1.5 text-sm font-medium text-[#7545A6]">
              {profile.credentialsLine}
            </p>
          </div>

          <div className="relative border-t border-[#ECE8F0] pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#6B6874]">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-[#7545A6] shrink-0" aria-hidden="true" />
              <span>
                {profile.positionTitle} · {t('NICRH, Mohakhali', 'এনআইসিআরএইচ, মহাখালী')}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[#48266D] font-medium">
              <Award className="h-3.5 w-3.5 text-[#C7A45C] shrink-0" aria-hidden="true" />
              <span>{t('BCPS Fellow', 'বিসিপিএস ফেলো')}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { BRAND_INFO } from '../config/vipConfig';

interface ViaCasaLogoProps {
  variant?: 'light' | 'dark';
  showDescriptor?: boolean;
  className?: string;
}

/**
 * Official Via Casa logo component rendering the original PNG emblem
 * with preserved aspect ratio and brand colors (#005478 & #F07D00).
 */
export function ViaCasaLogo({
  variant = 'light',
  showDescriptor = true,
  className = '',
}: ViaCasaLogoProps) {
  const isDarkSurface = variant === 'dark';

  return (
    <div className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      <div
        className={`inline-flex items-center shrink-0 ${
          isDarkSurface ? 'bg-white rounded-lg px-2.5 py-1.5 shadow-sm' : ''
        }`}
      >
        <img
          src={BRAND_INFO.logoSrc}
          alt="Via Casa – O Centro da Construção"
          className="h-8 w-auto object-contain select-none"
          width={154}
          height={80}
          decoding="async"
        />
      </div>

      <div className="flex flex-col leading-none border-l border-slate-300/70 pl-2.5">
        <span
          className={`font-display text-xs font-extrabold tracking-tight whitespace-nowrap ${
            isDarkSurface ? 'text-[#F07D00]' : 'text-[#005478]'
          }`}
        >
          VIA CASA VIP
        </span>
        {showDescriptor && (
          <span
            className={`mt-1 text-[10px] font-medium tracking-normal whitespace-nowrap ${
              isDarkSurface ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {BRAND_INFO.tagline}
          </span>
        )}
      </div>
    </div>
  );
}

import { useId } from 'react';
import { cn } from '../lib/utils';

type LogoSize = 'sm' | 'md' | 'lg' | 'xl';

const SIZES: Record<
  LogoSize,
  { crown: string; wordmark: string; design: string; gap: string }
> = {
  sm: {
    crown: 'h-[0.85rem] w-[1.7rem] min-[380px]:h-[0.95rem] min-[380px]:w-[1.9rem] sm:h-[1.05rem] sm:w-[2.1rem]',
    wordmark: 'text-[1.35rem] min-[380px]:text-[1.55rem] sm:text-[1.7rem]',
    design:
      'text-[0.46rem] tracking-[0.3em] ps-[0.3em] min-[380px]:text-[0.52rem] min-[380px]:tracking-[0.32em] min-[380px]:ps-[0.32em] sm:text-[0.56rem] sm:tracking-[0.34em] sm:ps-[0.34em]',
    gap: 'mt-[0.22rem]',
  },
  md: {
    crown: 'h-[1.25rem] w-[2.5rem]',
    wordmark: 'text-[2.5rem]',
    design: 'text-[0.78rem] tracking-[0.4em] ps-[0.4em]',
    gap: 'mt-[0.35rem]',
  },
  lg: {
    crown: 'h-[1.7rem] w-[3.4rem]',
    wordmark: 'text-[3.4rem]',
    design: 'text-[1rem] tracking-[0.46em] ps-[0.46em]',
    gap: 'mt-[0.45rem]',
  },
  xl: {
    crown: 'h-[1.4rem] w-[2.8rem] sm:h-[2rem] sm:w-[4rem] md:h-[2.6rem] md:w-[5.2rem]',
    wordmark: 'text-[3.2rem] sm:text-[4.6rem] md:text-[5.8rem]',
    design: 'text-[0.8rem] sm:text-[1rem] md:text-[1.15rem] tracking-[0.42em] ps-[0.42em] md:tracking-[0.48em] md:ps-[0.48em]',
    gap: 'mt-[0.45rem] sm:mt-[0.6rem] md:mt-[0.75rem]',
  },
};

export function CrownIcon({ className }: { className?: string }) {
  const rawId = useId();
  const id = rawId.replace(/[^a-zA-Z0-9]/g, '');
  return (
    <svg viewBox="0 0 84 48" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`crown-body-${id}`} x1="42" y1="5" x2="42" y2="45" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.3" stopColor="#e8edf7" />
          <stop offset="0.55" stopColor="#a8b3c8" />
          <stop offset="0.75" stopColor="#ffffff" />
          <stop offset="1" stopColor="#bcc5d6" />
        </linearGradient>
        <linearGradient id={`crown-shine-${id}`} x1="8" y1="20" x2="76" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7cb0ff" />
          <stop offset="0.5" stopColor="#ffffff" />
          <stop offset="1" stopColor="#a78bfa" />
        </linearGradient>
      </defs>
      <path
        d="M9 39 L15.5 17 L28 28.5 L42 6 L56 28.5 L68.5 17 L75 39 Z"
        fill={`url(#crown-body-${id})`}
        stroke={`url(#crown-shine-${id})`}
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      <path d="M42 6 L42 39" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="0.8" />
      <path d="M15.5 17 L28 28.5 L42 6" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="0.7" strokeLinejoin="round" />
      <rect x="9" y="41" width="66" height="4.5" rx="2.25" fill={`url(#crown-body-${id})`} />
      <circle cx="15.5" cy="15.5" r="2.8" fill="#9cc2ff" />
      <circle cx="42" cy="4.2" r="3.2" fill="#d9e6ff" />
      <circle cx="68.5" cy="15.5" r="2.8" fill="#b9a5ff" />
      <circle cx="42" cy="30" r="2.1" fill="#8b5cf6" />
    </svg>
  );
}

interface LogoProps {
  size?: LogoSize;
  className?: string;
}

/** The AYRIKDESIGN brand lockup: crown above, bold readable AYRIK wordmark, spaced DESIGN below. */
export function Logo({ size = 'md', className }: LogoProps) {
  const s = SIZES[size];
  return (
    <span
      dir="ltr"
      className={cn('inline-flex select-none flex-col items-center leading-none', className)}
      aria-label="AYRIKDESIGN"
    >
      <CrownIcon className={cn('shrink-0 drop-shadow-[0_2px_10px_rgba(124,176,255,0.4)]', s.crown)} />
      <span
        className={cn(
          'logo-silver whitespace-nowrap pb-[0.05em] font-latin font-extrabold leading-[0.95] tracking-[0.04em]',
          s.wordmark,
        )}
      >
        AYRIK
      </span>
      <span
        className={cn(
          'font-latin font-bold leading-none text-silver [text-shadow:0_1px_10px_rgba(124,176,255,0.25)]',
          s.design,
          s.gap,
        )}
      >
        DESIGN
      </span>
    </span>
  );
}

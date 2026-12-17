import React, { useId } from 'react';
import { BRAND } from '../config/brand';

export interface LogoProps {
  variant?: 'light' | 'dark';
  showApp?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: {
    icon: 'h-8 w-8',
    wordmark: 'text-xl',
    app: 'text-[9px] -mt-0.5',
    gap: 'gap-2',
  },
  md: {
    icon: 'h-9 w-9 sm:h-10 sm:w-10',
    wordmark: 'text-[22px] sm:text-2xl',
    app: 'text-[10px] -mt-1',
    gap: 'gap-2.5',
  },
  lg: {
    icon: 'h-11 w-11 sm:h-12 sm:w-12',
    wordmark: 'text-2xl sm:text-[28px]',
    app: 'text-[11px] -mt-1',
    gap: 'gap-3',
  },
} as const;

export const SezonacMark: React.FC<{
  variant?: 'light' | 'dark';
  className?: string;
}> = ({ variant = 'light', className = 'h-9 w-9' }) => {
  const uid = useId().replace(/:/g, '');
  const clipId = `sezonac-clip-${uid}`;
  const sunGradId = `sezonac-sun-${uid}`;
  const isDark = variant === 'dark';

  const upperWaveColor = isDark ? '#FFFFFF' : '#1E7F7E';
  const middleWaveColor = isDark ? '#1E7F7E' : '#0F2A3D';
  const bottomWaveColor = isDark ? '#FFFFFF' : '#0F2A3D';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="32" cy="32" r="28" />
        </clipPath>
        <linearGradient id={sunGradId} x1="36" y1="12" x2="52" y2="31" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F28C38" />
          <stop offset="100%" stopColor="#D95D39" />
        </linearGradient>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        {/* Warm Terracotta Rising Sun */}
        <circle cx="43" cy="21" r="10.5" fill={`url(#${sunGradId})`} />

        {/* Upper S-Wave Crest */}
        <path
          d="M 31 4 C 24 12 26 23.5 37 27.5 C 46 30.8 54 31 60 33.8 C 51 37.8 41 38 31 34 C 21 30 11 32 4 40 L 2 40 L 2 4 Z"
          fill={upperWaveColor}
        />

        {/* Middle Adriatic Wave Ribbon */}
        <path
          d="M 4 43.2 C 13 34.8 23 34 34 38.5 C 44 42.5 53 41.5 60 36.5 L 60 41.8 C 52 46.5 42 47 32 43 C 22 39 13 40 4 47.2 Z"
          fill={middleWaveColor}
        />

        {/* Lower Adriatic Wave Base */}
        <path
          d="M 4 50.5 C 13 43.5 23 43.5 33 47 C 43 50.5 52 49 60 44.5 L 60 62 L 4 62 Z"
          fill={bottomWaveColor}
        />
      </g>
    </svg>
  );
};

export const Logo: React.FC<LogoProps> = ({
  variant = 'light',
  showApp = false,
  size = 'md',
  className = '',
}) => {
  const s = SIZE_MAP[size];
  const isDark = variant === 'dark';

  return (
    <span className={`inline-flex items-center select-none ${s.gap} ${className}`}>
      <SezonacMark variant={variant} className={`${s.icon} shrink-0`} />
      <span className="inline-flex flex-col items-end leading-none">
        <span
          className={`font-display font-extrabold tracking-[-0.03em] leading-none ${s.wordmark} ${
            isDark ? 'text-white' : 'text-[#0F2A3D]'
          }`}
        >
          {BRAND.name}
          <span className="text-[#D95D39]">.</span>
        </span>
        {showApp && (
          <span
            className={`font-sans font-semibold tracking-tight leading-none ${s.app} ${
              isDark ? 'text-white/75' : 'text-[#5B6770]'
            }`}
          >
            .app
          </span>
        )}
      </span>
    </span>
  );
};

import React from 'react';
import { SITE } from '../config/site';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  className = '',
}) => {
  const isLight = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className={`relative flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
          isLight
            ? 'bg-white/10 ring-1 ring-white/20'
            : 'bg-[#0F171A] ring-1 ring-[#0F171A]/10 shadow-sm'
        }`}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          aria-hidden="true"
        >
          {/* 360 degree precision arc */}
          <circle
            cx="20"
            cy="20"
            r="15.5"
            stroke="#C69C53"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeDasharray="74 22"
          />
          {/* Architectural roof & pillar geometry */}
          <path
            d="M12.5 25.5V17L20 11.5L27.5 17V25.5"
            stroke="#F9F8F6"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17.5 25.5V20.5H22.5V25.5"
            stroke="#C69C53"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-1.5">
          <span
            className={`font-serif text-xl font-semibold tracking-tight ${
              isLight ? 'text-white' : 'text-[#0F171A]'
            }`}
          >
            {SITE.logo.main}
          </span>
          <span
            className={`text-[13px] font-semibold tracking-[0.14em] uppercase ${
              isLight ? 'text-white/95' : 'text-[#0F171A]'
            }`}
          >
            {SITE.logo.word}
          </span>
        </div>
        <span
          className={`mt-0.5 text-[10px] font-medium tracking-[0.26em] uppercase ${
            isLight ? 'text-[#D5AF6D]' : 'text-[#9A7230]'
          }`}
        >
          {SITE.logo.sub}
        </span>
      </div>
    </div>
  );
};

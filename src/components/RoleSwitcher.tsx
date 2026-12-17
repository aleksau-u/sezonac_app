import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Building2 } from 'lucide-react';

interface RoleSwitcherProps {
  active: 'seeker' | 'employers';
  className?: string;
}

export const RoleSwitcher: React.FC<RoleSwitcherProps> = ({
  active,
  className = '',
}) => {
  const isSeeker = active === 'seeker';
  const isEmployers = active === 'employers';

  return (
    <div
      role="navigation"
      aria-label="Odabir uloge"
      className={`grid w-full max-w-[430px] grid-cols-2 gap-1.5 rounded-2xl border border-[#CFC4B4] bg-[#EAE3D8] p-1.5 shadow-[0_2px_12px_rgba(15,42,61,0.08)] ${className}`}
    >
      <Link
        to="/"
        aria-current={isSeeker ? 'page' : undefined}
        className={`inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl px-2.5 text-[13px] font-bold whitespace-nowrap transition-all sm:min-h-[52px] sm:gap-2 sm:px-4 sm:text-[15px] ${
          isSeeker
            ? 'bg-[#0F2A3D] text-white shadow-[0_4px_14px_rgba(15,42,61,0.28)]'
            : 'role-tab-pulse-teal border border-[#1E7F7E]/45 bg-white text-[#0F2A3D] hover:border-[#1E7F7E] hover:bg-[#FAF8F4]'
        }`}
      >
        {!isSeeker ? (
          <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1E7F7E] opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#1E7F7E]" />
          </span>
        ) : (
          <Briefcase className="h-4 w-4 shrink-0" />
        )}
        <span>Tražim posao</span>
      </Link>

      <Link
        to="/poslodavci"
        aria-current={isEmployers ? 'page' : undefined}
        className={`inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl px-2.5 text-[13px] font-bold whitespace-nowrap transition-all sm:min-h-[52px] sm:gap-2 sm:px-4 sm:text-[15px] ${
          isEmployers
            ? 'bg-[#0F2A3D] text-white shadow-[0_4px_14px_rgba(15,42,61,0.28)]'
            : 'role-tab-pulse-terracotta border border-[#D95D39]/45 bg-white text-[#0F2A3D] hover:border-[#D95D39] hover:bg-[#FAF8F4]'
        }`}
      >
        {!isEmployers ? (
          <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D95D39] opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#D95D39]" />
          </span>
        ) : (
          <Building2 className="h-4 w-4 shrink-0" />
        )}
        <span>Za poslodavce</span>
        {!isEmployers && (
          <span className="rounded-full bg-[#D95D39] px-1.5 py-0.5 text-[10px] font-extrabold leading-none text-white tabular-nums">
            0 €
          </span>
        )}
      </Link>
    </div>
  );
};

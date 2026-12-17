import React from 'react';

export const JobCardSkeleton: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="flex h-full flex-col justify-between rounded-2xl border border-[#E3DDD3] bg-white p-3.5 shadow-card sm:p-5"
    >
      <div className="space-y-2">
        {/* Top row: Title + Bookmark */}
        <div className="flex items-start justify-between gap-2">
          <div className="h-5 w-3/4 rounded-md skeleton-shimmer sm:h-6" />
          <div className="h-9 w-9 shrink-0 rounded-xl skeleton-shimmer" />
        </div>

        {/* Meta row: Employer • City + Badge */}
        <div className="flex items-center justify-between gap-2">
          <div className="h-4 w-3/5 rounded-md skeleton-shimmer" />
          <div className="h-5 w-14 shrink-0 rounded-full skeleton-shimmer" />
        </div>

        {/* Salary row */}
        <div className="flex items-baseline gap-2 pt-0.5">
          <div className="h-6 w-36 rounded-md skeleton-shimmer" />
          <div className="h-3.5 w-10 rounded skeleton-shimmer" />
        </div>

        {/* Compact tags row */}
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          <div className="h-6 w-24 rounded-lg skeleton-shimmer" />
          <div className="h-6 w-20 rounded-lg skeleton-shimmer" />
          <div className="h-6 w-16 rounded-lg skeleton-shimmer" />
        </div>
      </div>

      {/* Footer row */}
      <div className="mt-2.5 flex items-center justify-between border-t border-[#EAE3D9] pt-2">
        <div className="h-3.5 w-16 rounded skeleton-shimmer" />
        <div className="h-4 w-16 rounded skeleton-shimmer" />
      </div>
    </div>
  );
};

export const RegionCardSkeleton: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#E3DDD3] bg-white shadow-card"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden skeleton-shimmer">
        <div className="absolute right-2.5 top-2.5 h-5 w-16 rounded-full bg-white/55 sm:right-3 sm:top-3 sm:h-6 sm:w-24" />
      </div>
      <div className="flex flex-1 items-center justify-between gap-2 p-3 sm:p-4">
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="h-4 w-28 rounded skeleton-shimmer sm:h-5 sm:w-36" />
          <div className="h-3 w-20 rounded skeleton-shimmer sm:w-28" />
        </div>
        <div className="h-7 w-7 shrink-0 rounded-full skeleton-shimmer" />
      </div>
    </div>
  );
};

export const WorkerCardSkeleton: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="flex h-full flex-col justify-between rounded-2xl border border-[#E3DDD3] bg-white p-5 shadow-card sm:p-6"
    >
      <div>
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 shrink-0 rounded-2xl skeleton-shimmer" />
            <div className="space-y-1.5">
              <div className="h-5 w-28 rounded-md skeleton-shimmer" />
              <div className="h-3.5 w-24 rounded skeleton-shimmer" />
            </div>
          </div>
          <div className="h-6 w-28 shrink-0 rounded-full skeleton-shimmer" />
        </div>

        {/* Roles & Experience */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          <div className="h-6 w-24 rounded-lg skeleton-shimmer" />
          <div className="h-6 w-20 rounded-lg skeleton-shimmer" />
          <div className="h-6 w-20 rounded-lg skeleton-shimmer" />
        </div>

        {/* Salary & Availability box */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl border border-[#E3DDD3] bg-[#F7F4EE] p-3">
          <div className="space-y-1.5">
            <div className="h-3 w-20 rounded skeleton-shimmer" />
            <div className="h-5 w-24 rounded skeleton-shimmer" />
          </div>
          <div className="space-y-1.5">
            <div className="h-3 w-16 rounded skeleton-shimmer" />
            <div className="h-4 w-24 rounded skeleton-shimmer" />
          </div>
        </div>

        {/* Bio lines */}
        <div className="mt-3.5 space-y-2">
          <div className="h-3.5 w-full rounded skeleton-shimmer" />
          <div className="h-3.5 w-5/6 rounded skeleton-shimmer" />
        </div>

        {/* Languages */}
        <div className="mt-4 flex gap-1.5">
          <div className="h-5 w-16 rounded-md skeleton-shimmer" />
          <div className="h-5 w-16 rounded-md skeleton-shimmer" />
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="mt-5 h-11 w-full rounded-xl skeleton-shimmer" />
    </div>
  );
};

export const JobCardSkeletonGrid: React.FC<{
  count?: number;
  className?: string;
}> = ({ count = 6, className = 'grid grid-cols-1 gap-5 md:grid-cols-2' }) => (
  <div aria-busy="true" aria-label="Učitavanje oglasa" className={className}>
    {Array.from({ length: count }).map((_, idx) => (
      <JobCardSkeleton key={idx} />
    ))}
  </div>
);

export const RegionCardSkeletonGrid: React.FC<{
  count?: number;
  className?: string;
}> = ({
  count = 6,
  className = 'mt-6 grid grid-cols-2 gap-3 sm:mt-7 sm:gap-5 lg:grid-cols-3',
}) => (
  <div aria-busy="true" aria-label="Učitavanje regija" className={className}>
    {Array.from({ length: count }).map((_, idx) => (
      <RegionCardSkeleton key={idx} />
    ))}
  </div>
);

export const WorkerCardSkeletonGrid: React.FC<{
  count?: number;
  className?: string;
}> = ({
  count = 6,
  className = 'mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3',
}) => (
  <div aria-busy="true" aria-label="Učitavanje baze radnika" className={className}>
    {Array.from({ length: count }).map((_, idx) => (
      <WorkerCardSkeleton key={idx} />
    ))}
  </div>
);

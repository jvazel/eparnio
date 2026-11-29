export interface SkeletonProps {
  className?: string;
}

/**
 * Placeholder animé léger (modes clair & sombre) remplaçant les textes « Chargement… ».
 */
export function Skeleton({ className = 'h-4 w-full' }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-xl bg-slate-200/80 dark:bg-slate-800 ${className}`}
    />
  );
}

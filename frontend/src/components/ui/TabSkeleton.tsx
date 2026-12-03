/**
 * Skeleton léger affiché pendant le chargement à la demande d'un onglet ou d'une sous-vue.
 */
export function TabSkeleton() {
  return (
    <div
      className="space-y-4 py-1 animate-pulse"
      role="status"
      aria-live="polite"
      aria-label="Chargement..."
    >
      <div className="h-44 w-full rounded-3xl bg-white/80 p-5 shadow-card dark:bg-slate-900/80">
        <div className="h-3.5 w-28 rounded-full bg-slate-200 dark:bg-slate-800" />
        <div className="mt-4 flex items-center justify-center">
          <div className="h-24 w-24 rounded-full bg-slate-200/80 dark:bg-slate-800" />
        </div>
      </div>

      <div className="space-y-2.5">
        <div className="h-3.5 w-36 rounded-full bg-slate-200 dark:bg-slate-800" />
        <div className="h-16 w-full rounded-2xl bg-white/80 shadow-card dark:bg-slate-900/80" />
        <div className="h-16 w-full rounded-2xl bg-white/80 shadow-card dark:bg-slate-900/80" />
      </div>
    </div>
  );
}

export function AuthSplashFallback() {
  return (
    <div
      role="status"
      aria-busy="true"
      className="flex min-h-dvh flex-col items-center justify-center bg-eparnio-bg px-6 dark:bg-slate-950"
    >
      <div className="flex h-14 w-14 animate-pulse items-center justify-center rounded-2xl bg-gradient-to-br from-eparnio-violet to-eparnio-blue text-2xl font-bold text-white shadow-lg">
        €
      </div>
      <div className="mt-4 h-2.5 w-24 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800" />
    </div>
  );
}

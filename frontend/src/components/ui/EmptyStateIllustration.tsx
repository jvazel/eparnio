export type EmptyStateVariant =
  | 'revenues'
  | 'fixed_charges'
  | 'envelopes'
  | 'savings'
  | 'trends';

export interface EmptyStateIllustrationProps {
  variant: EmptyStateVariant;
  className?: string;
}

/**
 * Illustrations SVG pastel inline légères (zéro dépendance externe)
 * pour rendre les états vides d'Eparnio chaleureux en modes clair et sombre.
 */
export function EmptyStateIllustration({
  variant,
  className = 'mx-auto h-24 w-28'
}: EmptyStateIllustrationProps) {
  return (
    <svg
      viewBox="0 0 120 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      data-testid={`empty-illustration-${variant}`}
      className={className}
    >
      {/* Halo pastel d'arrière-plan commun */}
      <ellipse
        cx="60"
        cy="54"
        rx="46"
        ry="34"
        className="fill-violet-100/70 dark:fill-violet-950/50"
      />

      {variant === 'revenues' && (
        <>
          {/* Portefeuille pastel */}
          <rect
            x="24"
            y="34"
            width="64"
            height="42"
            rx="12"
            className="fill-violet-200 stroke-violet-500 dark:fill-violet-900/70 dark:stroke-violet-400"
            strokeWidth="2.5"
          />
          <rect
            x="66"
            y="47"
            width="26"
            height="16"
            rx="8"
            className="fill-white stroke-violet-500 dark:fill-slate-800 dark:stroke-violet-400"
            strokeWidth="2.5"
          />
          <circle cx="75" cy="55" r="3" className="fill-violet-500 dark:fill-violet-300" />
          {/* Pièces flottantes */}
          <circle
            cx="48"
            cy="22"
            r="9"
            className="fill-amber-200 stroke-amber-500 dark:fill-amber-900/70 dark:stroke-amber-400"
            strokeWidth="2"
          />
          <circle
            cx="68"
            cy="18"
            r="6.5"
            className="fill-emerald-200 stroke-emerald-500 dark:fill-emerald-900/70 dark:stroke-emerald-400"
            strokeWidth="2"
          />
          {/* Étincelle */}
          <path
            d="M96 22L98 26L102 28L98 30L96 34L94 30L90 28L94 26L96 22Z"
            className="fill-violet-400 dark:fill-violet-300"
          />
        </>
      )}

      {variant === 'fixed_charges' && (
        <>
          {/* Calendrier / facture apaisé */}
          <rect
            x="28"
            y="22"
            width="58"
            height="56"
            rx="12"
            className="fill-white stroke-blue-400 dark:fill-slate-800 dark:stroke-blue-400"
            strokeWidth="2.5"
          />
          <path
            d="M28 36H86"
            className="stroke-blue-300 dark:stroke-blue-500/60"
            strokeWidth="2.5"
          />
          <rect x="40" y="16" width="6" height="12" rx="3" className="fill-blue-400" />
          <rect x="68" y="16" width="6" height="12" rx="3" className="fill-blue-400" />
          <rect
            x="38"
            y="45"
            width="28"
            height="5"
            rx="2.5"
            className="fill-slate-200 dark:fill-slate-600"
          />
          <rect
            x="38"
            y="56"
            width="20"
            height="5"
            rx="2.5"
            className="fill-slate-200 dark:fill-slate-600"
          />
          {/* Pastille coche verte */}
          <circle
            cx="84"
            cy="68"
            r="13"
            className="fill-emerald-100 stroke-emerald-500 dark:fill-emerald-900/80 dark:stroke-emerald-400"
            strokeWidth="2.5"
          />
          <path
            d="M78.5 68L82.2 71.7L89.5 64.3"
            className="stroke-emerald-600 dark:stroke-emerald-300"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {variant === 'envelopes' && (
        <>
          {/* Enveloppe arrière gauche (menthe) */}
          <rect
            x="18"
            y="36"
            width="48"
            height="34"
            rx="9"
            transform="rotate(-8 18 36)"
            className="fill-emerald-100 stroke-emerald-400 dark:fill-emerald-950/80 dark:stroke-emerald-400"
            strokeWidth="2"
          />
          {/* Enveloppe arrière droite (pêche/rose) */}
          <rect
            x="54"
            y="30"
            width="48"
            height="34"
            rx="9"
            transform="rotate(8 54 30)"
            className="fill-rose-100 stroke-rose-400 dark:fill-rose-950/80 dark:stroke-rose-400"
            strokeWidth="2"
          />
          {/* Enveloppe principale avant (bleu glacier) */}
          <rect
            x="30"
            y="38"
            width="60"
            height="40"
            rx="10"
            className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/90 dark:stroke-sky-400"
            strokeWidth="2.5"
          />
          <path
            d="M32 42L60 61L88 42"
            className="stroke-sky-500 dark:stroke-sky-400"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Étincelle */}
          <path
            d="M60 14L62 19L67 21L62 23L60 28L58 23L53 21L58 19L60 14Z"
            className="fill-amber-400 dark:fill-amber-300"
          />
        </>
      )}

      {variant === 'savings' && (
        <>
          {/* Bocal d'épargne */}
          <rect
            x="38"
            y="36"
            width="44"
            height="44"
            rx="14"
            className="fill-emerald-100/90 stroke-emerald-500 dark:fill-emerald-950/80 dark:stroke-emerald-400"
            strokeWidth="2.5"
          />
          <rect
            x="44"
            y="29"
            width="32"
            height="8"
            rx="4"
            className="fill-emerald-200 stroke-emerald-500 dark:fill-emerald-900 dark:stroke-emerald-400"
            strokeWidth="2"
          />
          {/* Plante qui pousse */}
          <path
            d="M60 66V44"
            className="stroke-emerald-600 dark:stroke-emerald-300"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M60 54C52 54 48 48 48 44C54 44 60 48 60 54Z"
            className="fill-emerald-400 dark:fill-emerald-500"
          />
          <path
            d="M60 48C68 48 72 42 72 38C66 38 60 42 60 48Z"
            className="fill-teal-400 dark:fill-teal-400"
          />
          {/* Pièce qui tombe */}
          <circle
            cx="60"
            cy="18"
            r="6"
            className="fill-amber-200 stroke-amber-500 dark:fill-amber-900/80 dark:stroke-amber-400"
            strokeWidth="2"
          />
        </>
      )}

      {variant === 'trends' && (
        <>
          {/* Carte graphique */}
          <rect
            x="22"
            y="24"
            width="76"
            height="54"
            rx="12"
            className="fill-white stroke-violet-300 dark:fill-slate-800 dark:stroke-violet-500/70"
            strokeWidth="2.5"
          />
          {/* Courbe douce */}
          <path
            d="M32 62L48 50L62 55L84 36"
            className="stroke-violet-500 dark:stroke-violet-400"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="48" cy="50" r="3.5" className="fill-sky-400" />
          <circle cx="62" cy="55" r="3.5" className="fill-emerald-400" />
          <circle cx="84" cy="36" r="4.5" className="fill-violet-500 dark:fill-violet-300" />
          {/* Étincelle */}
          <path
            d="M94 14L96 18L100 20L96 22L94 26L92 22L88 20L92 18L94 14Z"
            className="fill-amber-400 dark:fill-amber-300"
          />
        </>
      )}
    </svg>
  );
}

import { CheckCircle2, ChevronDown, ChevronUp, Circle, Sparkles, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { TabId } from '../../components/layout/BottomNav';
import { useTranslation } from '../../i18n';
import type { BudgetPeriodSummary, EnvelopeItem } from '../../types/budget.types';

export const ACTIVATION_CHECKLIST_DISMISSED_KEY = 'eparnio_activation_checklist_dismissed_v1';
const ACTIVATION_PWA_DONE_KEY = 'eparnio_activation_pwa_done_v1';

export interface ActivationChecklistCardProps {
  envelopes: EnvelopeItem[];
  summary: Pick<BudgetPeriodSummary, 'plannedIncome' | 'spentVariables'>;
  onNavigateToTab: (tab: TabId) => void;
  onOpenQuickAdd?: () => void;
}

interface ActivationStep {
  id: 'check_income' | 'first_expense' | 'install_pwa';
  label: string;
  done: boolean;
  onAction: () => void;
}

function isRunningAsStandalonePwa(): boolean {
  if (typeof window === 'undefined') return false;
  const matchStandalone = window.matchMedia?.('(display-mode: standalone)')?.matches ?? false;
  const iosStandalone = Boolean((window.navigator as { standalone?: boolean }).standalone);
  return matchStandalone || iosStandalone;
}

function readBooleanStorage(key: string): boolean {
  if (typeof window === 'undefined' || !window.localStorage) return false;
  try {
    return window.localStorage.getItem(key) === '1';
  } catch {
    return false;
  }
}

function writeBooleanStorage(key: string, value: boolean): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    if (value) {
      window.localStorage.setItem(key, '1');
    } else {
      window.localStorage.removeItem(key);
    }
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Carte pliable/fermable « Premiers pas » post-onboarding sur l'onglet Budget.
 * Guide l'utilisateur sur ses 3 premières actions concrètes et se coche automatiquement.
 */
export function ActivationChecklistCard({
  envelopes,
  summary,
  onNavigateToTab,
  onOpenQuickAdd
}: ActivationChecklistCardProps) {
  const { language } = useTranslation();
  const isEn = language === 'en';

  const [dismissed, setDismissed] = useState<boolean>(() =>
    readBooleanStorage(ACTIVATION_CHECKLIST_DISMISSED_KEY)
  );
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [pwaAcknowledged, setPwaAcknowledged] = useState<boolean>(
    () => isRunningAsStandalonePwa() || readBooleanStorage(ACTIVATION_PWA_DONE_KEY)
  );
  const [pwaHintVisible, setPwaHintVisible] = useState(false);

  useEffect(() => {
    if (isRunningAsStandalonePwa()) {
      setPwaAcknowledged(true);
    }
  }, []);

  // N'afficher la checklist d'activation que si le mois est déjà initialisé (au moins 1 revenu prévu)
  const hasPlannedIncome =
    summary.plannedIncome > 0 ||
    envelopes.some((env) => env.pillar === 'income' && env.allocatedAmount > 0);

  if (dismissed || !hasPlannedIncome) {
    return null;
  }

  const hasCheckedIncome = envelopes.some((env) => env.pillar === 'income' && env.isPaid);
  const hasFirstExpense =
    summary.spentVariables > 0 ||
    envelopes.some((env) => env.pillar === 'variable_envelope' && env.spentOrPaidAmount > 0);

  const handleInstallPwaClick = () => {
    setPwaAcknowledged(true);
    setPwaHintVisible(true);
    writeBooleanStorage(ACTIVATION_PWA_DONE_KEY, true);
  };

  const steps: ActivationStep[] = [
    {
      id: 'check_income',
      label: isEn ? 'Check off your 1st income (✓)' : 'Pointer ton 1er revenu (✓)',
      done: hasCheckedIncome,
      onAction: () => onNavigateToTab('revenus')
    },
    {
      id: 'first_expense',
      label: isEn
        ? 'Log your 1st expense with the + button'
        : 'Saisir ta 1re dépense avec le bouton +',
      done: hasFirstExpense,
      onAction: () => {
        if (onOpenQuickAdd) {
          onOpenQuickAdd();
        } else {
          onNavigateToTab('enveloppes');
        }
      }
    },
    {
      id: 'install_pwa',
      label: isEn
        ? 'Install Eparnio on your home screen (PWA)'
        : 'Installer Eparnio sur l’écran d’accueil (PWA)',
      done: pwaAcknowledged,
      onAction: handleInstallPwaClick
    }
  ];

  const completedCount = steps.filter((s) => s.done).length;
  const totalCount = steps.length;

  if (completedCount === totalCount && !pwaHintVisible) {
    return null;
  }

  const progressPct = Math.round((completedCount / totalCount) * 100);

  const handleDismiss = () => {
    setDismissed(true);
    writeBooleanStorage(ACTIVATION_CHECKLIST_DISMISSED_KEY, true);
  };

  return (
    <section
      aria-label={isEn ? 'First steps checklist' : 'Checklist Premiers pas'}
      className="rounded-2xl border border-violet-200/80 bg-white p-3.5 shadow-card dark:border-violet-800/50 dark:bg-slate-900"
    >
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          className="flex min-w-0 flex-1 items-center gap-2 text-left"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-950/60 dark:text-violet-300">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-xs font-bold text-slate-900 dark:text-slate-100">
              {isEn
                ? `First steps · ${completedCount}/${totalCount}`
                : `Premiers pas · ${completedCount}/${totalCount}`}
            </span>
            <span className="mt-1 block h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <span
                className="block h-full rounded-full bg-violet-600 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </span>
          </span>
          {isExpanded ? (
            <ChevronUp className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label={isEn ? 'Dismiss first steps' : 'Fermer la checklist Premiers pas'}
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {isExpanded ? (
        <ul className="mt-3 space-y-1.5">
          {steps.map((step) => (
            <li key={step.id}>
              <button
                type="button"
                onClick={step.onAction}
                className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                  step.done
                    ? 'bg-emerald-50/70 text-emerald-700 line-through dark:bg-emerald-950/30 dark:text-emerald-300'
                    : 'bg-slate-50 text-slate-700 hover:bg-violet-50 hover:text-violet-800 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-violet-950/40'
                }`}
              >
                {step.done ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                ) : (
                  <Circle className="h-4 w-4 shrink-0 text-slate-300 dark:text-slate-600" aria-hidden="true" />
                )}
                <span className="min-w-0 flex-1">{step.label}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      {pwaHintVisible && isExpanded ? (
        <p className="mt-2 rounded-xl bg-violet-50 px-2.5 py-1.5 text-[11px] text-violet-800 dark:bg-violet-950/40 dark:text-violet-200">
          {isEn
            ? 'Tip: use your browser menu → "Add to Home Screen" to launch Eparnio like a native app.'
            : 'Astuce : utilise le menu de ton navigateur → « Ajouter à l’écran d’accueil » pour lancer Eparnio en 1 tap.'}
        </p>
      ) : null}
    </section>
  );
}

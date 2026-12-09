import { ChevronRight, MailPlus, Plus, Receipt } from 'lucide-react';
import { type ReactNode, useState } from 'react';
import { useTranslation } from '../../i18n';
import { triggerHaptic } from '../../utils/haptics';

export interface QuickAddMenuAction {
  label: string;
  description?: string;
  icon?: ReactNode;
  onClick: () => void;
  primary?: boolean;
}

export interface QuickAddButtonProps {
  visible?: boolean;
  onClick: () => void;
  ariaLabel?: string;
  menuActions?: QuickAddMenuAction[];
}

/**
 * Bouton flottant d'action rapide (+ bleu) centré dans la zone mobile au-dessus de la BottomNav.
 */
export function QuickAddButton({
  visible = true,
  onClick,
  ariaLabel,
  menuActions
}: QuickAddButtonProps) {
  const { t } = useTranslation('common');
  const resolvedAriaLabel = ariaLabel ?? t('quickAdd.defaultAria');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  if (!visible) return null;

  const hasMenu = Boolean(menuActions && menuActions.length > 0);

  const handleMainClick = () => {
    triggerHaptic('light');
    if (hasMenu) {
      setIsMenuOpen((prev) => !prev);
      return;
    }
    onClick();
  };

  return (
    <>
      {hasMenu && isMenuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsMenuOpen(false)}
          className="fixed inset-0 z-20 bg-slate-950/20 backdrop-blur-[2px] transition-opacity"
        />
      )}

      <div className="pointer-events-none fixed inset-x-0 bottom-20 z-30 mx-auto flex max-w-md flex-col items-end gap-2.5 px-4 pb-safe">
        {hasMenu && isMenuOpen && (
          <div
            role="menu"
            aria-label={t('quickAdd.menuAria')}
            className="animate-eparnio-sheet-up pointer-events-auto flex w-64 flex-col gap-1.5 rounded-3xl border border-slate-200/80 bg-white/95 p-2 shadow-2xl backdrop-blur-md dark:border-slate-700/80 dark:bg-slate-900/95"
          >
            {menuActions!.map((action) => {
              const defaultIcon = action.primary ? (
                <Receipt className="h-4 w-4" aria-hidden="true" />
              ) : (
                <MailPlus className="h-4 w-4" aria-hidden="true" />
              );
              const defaultDescription = action.primary
                ? t('quickAdd.primaryDesc')
                : t('quickAdd.secondaryDesc');

              return (
                <button
                  key={action.label}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    triggerHaptic('medium');
                    setIsMenuOpen(false);
                    action.onClick();
                  }}
                  className="group flex min-h-12 items-center gap-3 rounded-2xl px-2.5 py-2 text-left transition-colors hover:bg-slate-100/90 active:scale-[0.98] dark:hover:bg-slate-800/90"
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      action.primary
                        ? 'bg-blue-100 text-blue-600 dark:bg-blue-950/70 dark:text-blue-300'
                        : 'bg-violet-100 text-violet-600 dark:bg-violet-950/70 dark:text-violet-300'
                    }`}
                  >
                    {action.icon ?? defaultIcon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-bold text-slate-900 dark:text-slate-50">
                      {action.label}
                    </span>
                    <span className="block truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {action.description ?? defaultDescription}
                    </span>
                  </span>
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 dark:text-slate-600"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        )}

        <button
          type="button"
          onClick={handleMainClick}
          aria-label={resolvedAriaLabel}
          aria-expanded={hasMenu ? isMenuOpen : undefined}
          className="pointer-events-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-eparnio-blue text-white shadow-lg transition-transform duration-200 hover:bg-blue-600 active:scale-95"
        >
          <Plus
            className={`h-7 w-7 transition-transform duration-200 ${
              hasMenu && isMenuOpen ? 'rotate-45' : ''
            }`}
            strokeWidth={2.5}
          />
        </button>
      </div>
    </>
  );
}

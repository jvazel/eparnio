import { Check, Copy, Plus } from 'lucide-react';
import { BottomSheet } from '../../../components/ui/BottomSheet';
import {
  formatDateKeyLongFr,
  type CalendarDay,
  type CalendarEvent,
} from '../../../services/calendar.service';
import { triggerHaptic } from '../../../utils/haptics';

interface CalendarDaySheetProps {
  day: CalendarDay | null;
  onClose: () => void;
  onTogglePaid: (envelopeId: string, nextIsPaid: boolean) => void;
  onAddExpenseOnDay: (dateKey: string) => void;
  onDuplicateExpense?: (event: CalendarEvent) => void;
  isToggling?: boolean;
}

function getPillarBadgeLabel(ev: CalendarEvent): string {
  switch (ev.pillar) {
    case 'income':
      return 'Revenu';
    case 'fixed_charge':
      return 'Charge fixe';
    case 'savings':
      return 'Épargne';
    case 'asset':
      return 'Patrimoine';
    default:
      return 'Dépense variable';
  }
}

export function CalendarDaySheet({
  day,
  onClose,
  onTogglePaid,
  onAddExpenseOnDay,
  onDuplicateExpense,
  isToggling = false,
}: CalendarDaySheetProps) {
  const isOpen = Boolean(day);

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={day ? formatDateKeyLongFr(day.dateKey) : ''}
      footer={
        day ? (
          <button
            type="button"
            onClick={() => {
              triggerHaptic('light');
              onAddExpenseOnDay(day.dateKey);
            }}
            className="w-full py-3.5 rounded-2xl bg-eparnio-blue text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm active:scale-[0.99] transition-transform"
          >
            <Plus className="w-4 h-4" />
            Ajouter une dépense ce jour
          </button>
        ) : undefined
      }
    >
      {day ? (
        <div className="space-y-3">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {day.events.length === 0
              ? 'Aucune opération ce jour'
              : `${day.events.length} opération${day.events.length > 1 ? 's' : ''}`}
          </p>

          {/* Liste des opérations */}
          <div className="space-y-2.5">
            {day.events.map((ev) => {
              const isIncome = ev.pillar === 'income';
              const canToggle = ev.kind === 'envelope';

              return (
                <div
                  key={ev.id}
                  className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/60"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-10 h-10 rounded-full bg-white dark:bg-slate-900 flex items-center justify-center text-lg shrink-0 border-2"
                      style={{ borderColor: ev.color }}
                    >
                      {ev.emoji}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                          {ev.label}
                        </p>
                        {ev.isOverdue && (
                          <span className="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300 shrink-0">
                            En retard
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span>{getPillarBadgeLabel(ev)}</span>
                        {ev.paidByUser && (
                          <span
                            className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-medium text-white"
                            style={{ backgroundColor: ev.paidByUser.color }}
                          >
                            {ev.paidByUser.avatarEmoji} {ev.paidByUser.displayName}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <span
                      className={`text-sm font-bold tabular-nums ${
                        isIncome
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-slate-900 dark:text-slate-100'
                      }`}
                    >
                      {isIncome ? '+' : '-'}
                      {ev.amount.toLocaleString('fr-FR', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}{' '}
                      €
                    </span>

                    {canToggle && (
                      <button
                        type="button"
                        disabled={isToggling}
                        onClick={() => {
                          triggerHaptic(ev.isPaid ? 'light' : 'success');
                          onTogglePaid(ev.envelopeId, !ev.isPaid);
                        }}
                        aria-label={ev.isPaid ? 'Marquer comme à venir' : 'Pointer comme payé'}
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                          ev.isPaid
                            ? 'bg-emerald-500 text-white'
                            : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-300'
                        }`}
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    )}

                    {ev.kind === 'transaction' && onDuplicateExpense && (
                      <button
                        type="button"
                        onClick={() => {
                          triggerHaptic('light');
                          onDuplicateExpense(ev);
                        }}
                        aria-label={`Dupliquer ${ev.label}`}
                        title="Dupliquer cette dépense"
                        className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-200 hover:bg-violet-100 hover:text-violet-700 dark:hover:bg-violet-950/60 dark:hover:text-violet-300 flex items-center justify-center transition-colors"
                      >
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}
    </BottomSheet>
  );
}

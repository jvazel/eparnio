import { Check, ChevronRight, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Button } from '../../components/ui/Button';
import { StoryDeck, type StorySlide } from '../../components/ui/StoryDeck';
import { useTranslation } from '../../i18n';
import type { WeeklyDigestResult } from '../../services/weeklyHabit.service';
import { formatCurrency, formatShortDate } from '../../utils/format';

export interface WeeklyDigestSheetProps {
  isOpen: boolean;
  onClose: () => void;
  digest: WeeklyDigestResult | null;
  onMarkFixedChargePaid?: (periodId: string, envelopeId: string) => Promise<void> | void;
  onSelectEnvelope?: (envelopeId: string) => void;
}

const RHYTHM_STYLE = {
  serene: {
    labelKey: 'weeklyRhythmSerene',
    tone: 'emerald' as const,
    className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
  },
  watch: {
    labelKey: 'weeklyRhythmWatch',
    tone: 'amber' as const,
    className: 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
  },
  adjust: {
    labelKey: 'weeklyRhythmAdjust',
    tone: 'violet' as const,
    className: 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
  }
} as const;

export function WeeklyDigestSheet({
  isOpen,
  onClose,
  digest,
  onMarkFixedChargePaid,
  onSelectEnvelope
}: WeeklyDigestSheetProps) {
  const { t } = useTranslation('analyticsDomain');
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setActiveIndex(0);
    }
  }, [isOpen]);

  if (!digest) return null;

  const rhythm = RHYTHM_STYLE[digest.rhythmStatus];

  const slides: StorySlide[] = [
    {
      id: 'weekly-cap',
      tone: rhythm.tone,
      eyebrow: t('weeklyDigestTitle'),
      title: t('weeklyCapTitle'),
      content: (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${rhythm.className}`}>
              {t(rhythm.labelKey)}
            </span>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t('weeklyRemainingToLive', { days: digest.daysRemaining })}
            </span>
          </div>

          <div className="rounded-2xl bg-white/85 p-4 text-center shadow-sm dark:bg-slate-800/80">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t('weeklyBudgetPerDay')}
            </p>
            <p className="mt-1 text-4xl font-extrabold tabular-nums text-emerald-600 dark:text-emerald-400">
              {formatCurrency(digest.dailyAllowance)}
            </p>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Reste à vivre :{' '}
              <span className="font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {formatCurrency(digest.remainingToLive)}
              </span>
            </p>
          </div>

          <div className="flex items-start gap-2.5 rounded-2xl bg-violet-50/80 p-3.5 text-xs text-violet-900 dark:bg-violet-950/40 dark:text-violet-200">
            <Sparkles
              className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400"
              aria-hidden="true"
            />
            <p className="font-medium leading-relaxed">{digest.positiveNote}</p>
          </div>
        </div>
      )
    },
    {
      id: 'weekly-fixed',
      tone: 'sky',
      eyebrow: t('weeklyDigestTitle'),
      title: t('weeklyFixedNext7Title'),
      content: (
        <div className="space-y-2.5">
          {digest.upcomingFixedTotal > 0 && (
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Total à prévoir :{' '}
              <span className="font-bold tabular-nums text-slate-900 dark:text-slate-50">
                {formatCurrency(digest.upcomingFixedTotal)}
              </span>
            </p>
          )}

          {digest.upcomingFixedCharges.length === 0 ? (
            <p className="rounded-2xl border border-slate-100 bg-white p-4 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
              {t('weeklyFixedNext7Empty')}
            </p>
          ) : (
            <div className="space-y-2">
              {digest.upcomingFixedCharges.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 bg-white text-base dark:bg-slate-800"
                      style={{ borderColor: item.color }}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-50">
                        {item.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-bold tabular-nums">{formatCurrency(item.amount)}</span>
                        {' · '}
                        {formatShortDate(item.dueDate)}
                      </p>
                    </div>
                  </div>
                  {onMarkFixedChargePaid && item.periodId && (
                    <button
                      type="button"
                      onClick={() => void onMarkFixedChargePaid(item.periodId, item.id)}
                      aria-label={t('weeklyMarkPaidAria', { name: item.name })}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-emerald-100 hover:text-emerald-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-emerald-950/60 dark:hover:text-emerald-300"
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )
    },
    {
      id: 'weekly-envelopes',
      tone: 'amber',
      eyebrow: t('weeklyDigestTitle'),
      title: t('weeklyEnvelopesWatchTitle'),
      content: (
        <div className="space-y-2.5">
          {digest.envelopesToWatch.length === 0 ? (
            <p className="rounded-2xl border border-slate-100 bg-white p-4 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
              {t('weeklyEnvelopesWatchEmpty')}
            </p>
          ) : (
            <div className="space-y-2">
              {digest.envelopesToWatch.map((env) => (
                <button
                  key={env.id}
                  type="button"
                  onClick={() => {
                    onSelectEnvelope?.(env.id);
                    onClose();
                  }}
                  className="flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-white p-3 text-left shadow-sm transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800/70"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 bg-white text-base dark:bg-slate-800"
                      style={{ borderColor: env.color }}
                      aria-hidden="true"
                    >
                      {env.icon}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-50">
                        {env.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {t('weeklyRemainingPrefix')}
                        <span className="font-bold tabular-nums text-slate-800 dark:text-slate-200">
                          {formatCurrency(env.remainingAmount)}
                        </span>{' '}
                        {t('weeklyConsumedPct', { pct: env.consumedPercent })}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                </button>
              ))}
            </div>
          )}
        </div>
      )
    }
  ];

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={t('weeklyDigestTitle')}>
      <div className="pb-2">
        <StoryDeck
          slides={slides}
          activeIndex={activeIndex}
          onChangeIndex={setActiveIndex}
          finalAction={
            <Button type="button" variant="violet" fullWidth onClick={onClose}>
              {t('weeklyCloseBtn')}
            </Button>
          }
        />
      </div>
    </BottomSheet>
  );
}

import { Copy } from 'lucide-react';
import type { GlobalSearchItem } from '../../../services/search.service';
import { formatCurrency } from '../../../utils/format';
import {
  getMemberLabel,
  highlightMatch,
  type SearchBudgetMember
} from './searchUtils';

export interface SearchResultGroup {
  label: string;
  items: GlobalSearchItem[];
}

export interface SearchResultsListProps {
  groupedResults: SearchResultGroup[];
  query: string;
  isSharedBudget: boolean;
  memberMap: Map<string, SearchBudgetMember>;
  onSelectItem: (item: GlobalSearchItem) => void;
  onDuplicateItem?: (item: GlobalSearchItem) => void;
}

export function SearchResultsList({
  groupedResults,
  query,
  isSharedBudget,
  memberMap,
  onSelectItem,
  onDuplicateItem
}: SearchResultsListProps) {
  return (
    <>
      {groupedResults.map((group) => (
        <section key={group.label} className="space-y-1.5">
          <h3 className="px-1 text-[11px] font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">
            {group.label}
          </h3>
          <div className="space-y-1.5">
            {group.items.map((item) => {
              const member = item.memberId ? memberMap.get(item.memberId) : undefined;
              const formattedDate = new Date(item.date).toLocaleDateString('fr-FR', {
                day: 'numeric',
                month: 'short',
                year: 'numeric'
              });
              const canDuplicate = item.kind === 'transaction' && Boolean(onDuplicateItem);
              return (
                <div
                  key={`${item.kind}-${item.id}`}
                  className="flex w-full items-center gap-2 rounded-2xl border border-slate-100 bg-white p-3 shadow-card transition-transform dark:border-slate-800 dark:bg-slate-900"
                >
                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left active:scale-[0.99]"
                  >
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 bg-white text-base dark:bg-slate-800"
                      style={{ borderColor: item.envelopeColor }}
                      aria-hidden="true"
                    >
                      {item.envelopeIcon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <p className="truncate text-sm font-bold text-slate-900 dark:text-slate-50">
                          {highlightMatch(item.title, query)}
                        </p>
                        {isSharedBudget && member ? (
                          <span
                            className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white"
                            style={{ backgroundColor: member.color }}
                            title={getMemberLabel(member)}
                          >
                            {getMemberLabel(member).charAt(0).toUpperCase()}
                          </span>
                        ) : null}
                      </div>
                      <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                        {item.envelopeName} · {formattedDate}
                      </p>
                      {item.notes ? (
                        <p className="mt-0.5 truncate text-[11px] italic text-slate-400 dark:text-slate-500">
                          « {highlightMatch(item.notes, query)} »
                        </p>
                      ) : null}
                      {item.tags && item.tags.length > 0 ? (
                        <div className="mt-1 flex flex-wrap gap-1">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center rounded-full bg-violet-50 px-2 py-0.5 text-[10px] font-semibold text-violet-700 dark:bg-violet-950/60 dark:text-violet-300"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </div>
                    <span
                      className={`shrink-0 text-sm font-bold tabular-nums ${
                        item.kind === 'income'
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-slate-900 dark:text-slate-100'
                      }`}
                    >
                      {item.kind === 'income' ? '+' : ''}
                      {formatCurrency(item.amount)}
                    </span>
                  </button>
                  {canDuplicate && onDuplicateItem ? (
                    <button
                      type="button"
                      onClick={() => onDuplicateItem(item)}
                      aria-label={`Dupliquer ${item.title}`}
                      title="Dupliquer cette dépense"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-violet-100 hover:text-violet-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-violet-950/60 dark:hover:text-violet-300"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : null}
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </>
  );
}

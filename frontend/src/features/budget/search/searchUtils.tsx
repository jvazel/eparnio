import { Fragment } from 'react';
import type { GlobalSearchFilterType } from '../../../services/search.service';

export interface SearchBudgetMember {
  userId: string;
  firstName?: string;
  displayName?: string;
  color: string;
}

export function getMemberLabel(member?: SearchBudgetMember): string {
  return member?.displayName?.trim() || member?.firstName?.trim() || 'Membre';
}

export const FILTER_OPTION_KEYS: { id: GlobalSearchFilterType; labelKey: string }[] = [
  { id: 'all', labelKey: 'searchFilterAll' },
  { id: 'variable_expense', labelKey: 'searchFilterVariable' },
  { id: 'fixed_charge', labelKey: 'searchFilterFixed' },
  { id: 'income', labelKey: 'searchFilterIncome' },
  { id: 'notes', labelKey: 'searchFilterNotes' }
];

export const MONTH_NAME_KEYS = [
  'searchMonth1',
  'searchMonth2',
  'searchMonth3',
  'searchMonth4',
  'searchMonth5',
  'searchMonth6',
  'searchMonth7',
  'searchMonth8',
  'searchMonth9',
  'searchMonth10',
  'searchMonth11',
  'searchMonth12'
];

function getRecentStorageKey(budgetId: string): string {
  return `eparnio_recent_searches_${budgetId}`;
}

export function readRecentSearches(budgetId: string): string[] {
  try {
    const raw = localStorage.getItem(getRecentStorageKey(budgetId));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string').slice(0, 5)
      : [];
  } catch {
    return [];
  }
}

export function saveRecentSearch(budgetId: string, term: string): string[] {
  const trimmed = term.trim();
  if (!trimmed) return readRecentSearches(budgetId);
  const existing = readRecentSearches(budgetId).filter(
    (item) => item.toLowerCase() !== trimmed.toLowerCase()
  );
  const next = [trimmed, ...existing].slice(0, 5);
  try {
    localStorage.setItem(getRecentStorageKey(budgetId), JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  return next;
}

export function clearRecentSearches(budgetId: string): void {
  try {
    localStorage.removeItem(getRecentStorageKey(budgetId));
  } catch {
    // Ignore storage errors
  }
}

export function highlightMatch(text: string, query: string) {
  const trimmed = query.trim();
  if (!trimmed || trimmed.length < 2) return text;
  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  if (parts.length === 1) return text;
  const lowerQuery = trimmed.toLowerCase();
  return parts.map((part, idx) =>
    part.toLowerCase() === lowerQuery ? (
      <mark
        key={idx}
        className="rounded bg-violet-100 px-0.5 text-violet-900 dark:bg-violet-900/70 dark:text-violet-100"
      >
        {part}
      </mark>
    ) : (
      <Fragment key={idx}>{part}</Fragment>
    )
  );
}

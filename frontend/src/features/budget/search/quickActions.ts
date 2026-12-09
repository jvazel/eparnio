export type QuickPaletteActionCategory = 'action' | 'tool' | 'export' | 'navigation';

export type QuickPaletteActionIcon =
  | 'plus'
  | 'sparkles'
  | 'lock'
  | 'upload'
  | 'download'
  | 'file-text'
  | 'users'
  | 'calendar'
  | 'wallet'
  | 'pie-chart'
  | 'award'
  | 'credit-card'
  | 'piggy-bank'
  | 'eye-off'
  | 'layers'
  | 'bell'
  | 'user'
  | 'share';

export interface QuickPaletteAction {
  id: string;
  title: string;
  description: string;
  keywords: string[];
  category: QuickPaletteActionCategory;
  icon: QuickPaletteActionIcon;
  isAvailable?: boolean;
  onRun: () => void;
}

export function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Filtre localement et instantanément les actions rapides de la palette (insensible aux accents et à la casse).
 */
export function filterQuickActions(
  actions: QuickPaletteAction[],
  query: string,
  limit = 4
): QuickPaletteAction[] {
  const available = actions.filter((action) => action.isAvailable !== false);
  const normalizedQuery = normalizeSearchText(query);

  if (!normalizedQuery) {
    return available.slice(0, limit);
  }

  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) {
    return available.slice(0, limit);
  }

  const scored: Array<{ action: QuickPaletteAction; score: number }> = [];

  for (const action of available) {
    const titleNorm = normalizeSearchText(action.title);
    const descNorm = normalizeSearchText(action.description);
    const keywordsNorm = normalizeSearchText(action.keywords.join(' '));
    const haystack = `${titleNorm} ${descNorm} ${keywordsNorm}`;

    const allMatch = tokens.every((token) => haystack.includes(token));
    if (!allMatch) {
      continue;
    }

    let score = 1;
    if (titleNorm.startsWith(normalizedQuery)) {
      score += 4;
    } else if (titleNorm.includes(normalizedQuery)) {
      score += 2;
    } else if (keywordsNorm.includes(normalizedQuery)) {
      score += 1;
    }

    scored.push({ action, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((item) => item.action);
}

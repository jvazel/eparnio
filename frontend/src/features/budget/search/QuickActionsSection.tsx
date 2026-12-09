import {
  Award,
  Bell,
  Calendar,
  ChevronRight,
  CreditCard,
  Download,
  EyeOff,
  FileText,
  Layers,
  Lock,
  PieChart,
  PiggyBank,
  Plus,
  Share2,
  Sparkles,
  Upload,
  User,
  Users,
  Wallet
} from 'lucide-react';
import type { QuickPaletteAction, QuickPaletteActionIcon } from './quickActions';

export interface QuickActionsSectionProps {
  heading: string;
  actions: QuickPaletteAction[];
  activeIndex?: number;
  compact?: boolean;
  onSelectAction: (action: QuickPaletteAction) => void;
}

function renderActionIcon(icon: QuickPaletteActionIcon) {
  const cls = 'h-4 w-4';
  switch (icon) {
    case 'plus':
      return <Plus className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'lock':
      return <Lock className={cls} aria-hidden="true" />;
    case 'upload':
      return <Upload className={cls} aria-hidden="true" />;
    case 'download':
      return <Download className={cls} aria-hidden="true" />;
    case 'file-text':
      return <FileText className={cls} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'calendar':
      return <Calendar className={cls} aria-hidden="true" />;
    case 'wallet':
      return <Wallet className={cls} aria-hidden="true" />;
    case 'pie-chart':
      return <PieChart className={cls} aria-hidden="true" />;
    case 'award':
      return <Award className={cls} aria-hidden="true" />;
    case 'credit-card':
      return <CreditCard className={cls} aria-hidden="true" />;
    case 'piggy-bank':
      return <PiggyBank className={cls} aria-hidden="true" />;
    case 'eye-off':
      return <EyeOff className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'bell':
      return <Bell className={cls} aria-hidden="true" />;
    case 'user':
      return <User className={cls} aria-hidden="true" />;
    case 'share':
      return <Share2 className={cls} aria-hidden="true" />;
  }
}

export function QuickActionsSection({
  heading,
  actions,
  activeIndex = -1,
  compact = false,
  onSelectAction
}: QuickActionsSectionProps) {
  if (actions.length === 0) {
    return null;
  }

  return (
    <div>
      <p className="mb-2 px-1 text-xs font-bold uppercase tracking-wide text-slate-400">
        {heading}
      </p>
      <div className={compact ? 'grid grid-cols-2 gap-2' : 'space-y-2'}>
        {actions.map((action, index) => {
          const isHighlighted = index === activeIndex;
          return (
            <button
              key={action.id}
              type="button"
              onClick={() => onSelectAction(action)}
              aria-selected={isHighlighted ? true : undefined}
              className={`flex w-full items-center gap-2.5 rounded-2xl border p-3 text-left shadow-card transition-all active:scale-[0.98] ${
                isHighlighted
                  ? 'border-violet-400 bg-violet-50/80 ring-1 ring-violet-300 dark:border-violet-500 dark:bg-violet-950/50 dark:ring-violet-700'
                  : 'border-slate-100 bg-white hover:border-violet-200 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-violet-800'
              }`}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950/60 dark:text-violet-300">
                {renderActionIcon(action.icon)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {action.title}
                </span>
                {!compact ? (
                  <span className="block truncate text-[11px] text-slate-500 dark:text-slate-400">
                    {action.description}
                  </span>
                ) : null}
              </span>
              {!compact ? (
                <ChevronRight
                  className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500"
                  aria-hidden="true"
                />
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

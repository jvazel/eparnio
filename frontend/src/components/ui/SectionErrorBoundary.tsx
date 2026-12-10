import { AlertTriangle, RotateCcw } from 'lucide-react';
import { Component, type ErrorInfo, type ReactNode } from 'react';
import { translate } from '../../i18n';

export interface SectionErrorBoundaryProps {
  children: ReactNode;
  variant?: 'tab' | 'widget';
  sectionLabel?: string;
  resetKey?: string | number;
  onRetry?: () => void;
}

interface SectionErrorBoundaryState {
  hasError: boolean;
  retryCount: number;
}

/**
 * Barrière d'erreur granulaire par onglet ou widget analytique (Recharts, calendrier, patrimoine).
 * Isole les erreurs ponctuelles sans bloquer la navigation ni la saisie d'une dépense,
 * et propose un bouton « Réessayer » pour remonter uniquement le bloc concerné.
 */
export class SectionErrorBoundary extends Component<
  SectionErrorBoundaryProps,
  SectionErrorBoundaryState
> {
  public state: SectionErrorBoundaryState = { hasError: false, retryCount: 0 };

  public static getDerivedStateFromError(): Partial<SectionErrorBoundaryState> {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    if (import.meta.env.DEV) {
      const scope = this.props.sectionLabel ?? this.props.variant ?? 'section';
      console.error(`[SectionErrorBoundary:${scope}]`, error, info.componentStack);
    }
  }

  public componentDidUpdate(prevProps: SectionErrorBoundaryProps): void {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  private handleRetry = (): void => {
    this.setState((prev) => ({ hasError: false, retryCount: prev.retryCount + 1 }));
    this.props.onRetry?.();
  };

  public render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const isTab = this.props.variant === 'tab';
    const title = this.props.sectionLabel
      ? translate('common.errorBoundary.sectionTitleNamed', { section: this.props.sectionLabel })
      : isTab
        ? translate('common.errorBoundary.tabTitle')
        : translate('common.errorBoundary.widgetTitle');

    return (
      <div
        role="alert"
        className={`rounded-3xl border border-rose-200/80 bg-white shadow-card dark:border-rose-900/50 dark:bg-slate-900 ${
          isTab ? 'my-4 px-5 py-8 text-center' : 'p-4'
        }`}
      >
        <div
          className={
            isTab ? 'mx-auto flex max-w-xs flex-col items-center gap-3' : 'flex items-start gap-3'
          }
        >
          <span
            aria-hidden="true"
            className={`flex shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400 ${
              isTab ? 'h-12 w-12' : 'h-10 w-10'
            }`}
          >
            <AlertTriangle className={isTab ? 'h-6 w-6' : 'h-5 w-5'} />
          </span>

          <div className={isTab ? 'space-y-1.5' : 'min-w-0 flex-1 space-y-1'}>
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{title}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {translate('common.errorBoundary.sectionDescription')}
            </p>
            <div className={isTab ? 'pt-2' : 'pt-1.5'}>
              <button
                type="button"
                onClick={this.handleRetry}
                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-eparnio-blue px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:opacity-95 active:scale-[0.98]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{translate('common.errorBoundary.retry')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

import { Component, type ErrorInfo, type ReactNode } from 'react';
import { translate } from '../../i18n';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle?: string;
  onReset?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Barrière d'erreur React globale (modes clair & sombre) évitant tout écran blanc
 * en cas d'exception inattendue et proposant un rechargement sécurisé sans exposer de stacktrace.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    if (import.meta.env.DEV) {
      console.error('[ErrorBoundary]', error, info.componentStack);
    }
  }

  private handleReload = (): void => {
    this.setState({ hasError: false });
    if (this.props.onReset) {
      this.props.onReset();
      return;
    }
    window.location.reload();
  };

  public render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div
        role="alert"
        className="flex min-h-[60vh] flex-col items-center justify-center bg-eparnio-bg px-6 text-center text-slate-900 dark:bg-slate-950 dark:text-slate-100"
      >
        <div className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-2xl dark:bg-rose-950/50">
            ⚠️
          </div>
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {this.props.fallbackTitle ?? translate('common.errorBoundary.title')}
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            {translate('common.errorBoundary.description')}
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            className="mt-5 w-full rounded-2xl bg-eparnio-blue px-4 py-3 text-sm font-semibold text-white shadow-sm transition active:scale-[0.98]"
          >
            {translate('common.errorBoundary.reload')}
          </button>
        </div>
      </div>
    );
  }
}

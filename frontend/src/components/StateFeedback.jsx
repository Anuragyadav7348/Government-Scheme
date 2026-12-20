import { AlertTriangle, RefreshCw, SearchX } from 'lucide-react';

export function SkeletonGrid({ count = 6 }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5 shadow-card"
        >
          <div className="flex justify-between">
            <div className="h-5 w-24 rounded-full bg-slate-200" />
            <div className="h-5 w-20 rounded-full bg-slate-200" />
          </div>
          <div className="mt-4 h-5 w-3/4 rounded bg-slate-200" />
          <div className="mt-2 h-4 w-full rounded bg-slate-100" />
          <div className="mt-1.5 h-4 w-5/6 rounded bg-slate-100" />
          <div className="mt-4 h-16 w-full rounded-xl bg-surface" />
          <div className="mt-4 flex gap-2">
            <div className="h-9 flex-1 rounded-xl bg-slate-200" />
            <div className="h-9 flex-1 rounded-xl bg-slate-200" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ title, actionLabel, onAction }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center shadow-card">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-50 text-navy-700">
        <SearchX className="h-6 w-6" aria-hidden="true" />
      </div>
      <p className="mx-auto mt-3 max-w-md text-sm font-medium text-slate-600">{title}</p>
      {actionLabel && onAction && (
        <button type="button" onClick={onAction} className="kamal-btn-outline mt-4 text-xs">
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export function ErrorNotice({ message, retryLabel, onRetry }) {
  return (
    <div
      role="status"
      className="mb-5 flex flex-col items-start justify-between gap-3 rounded-2xl border border-saffron-200 bg-saffron-50 px-4 py-3 text-xs text-navy-800 sm:flex-row sm:items-center"
    >
      <span className="inline-flex items-center gap-2 font-medium">
        <AlertTriangle className="h-4 w-4 shrink-0 text-saffron-600" aria-hidden="true" />
        {message}
      </span>
      {retryLabel && onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-saffron-300 bg-white px-3 py-1.5 font-semibold text-navy-700 hover:bg-saffron-100"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          {retryLabel}
        </button>
      )}
    </div>
  );
}

"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";
import { AlertTriangle, BarChart3 } from "lucide-react";

export function AnalyticsPanel({
  eyebrow,
  title,
  description,
  action,
  coverage,
  children,
  className = "",
  labelledBy,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  action?: ReactNode;
  coverage?: ReactNode;
  children: ReactNode;
  className?: string;
  labelledBy: string;
}) {
  return (
    <section className={`analytics-panel ${className}`} aria-labelledby={labelledBy}>
      <header className="analytics-panel__header">
        <div className="min-w-0">
          {eyebrow && <p className="section-kicker">{eyebrow}</p>}
          <h2 id={labelledBy} className="mt-1.5 text-[18px] leading-[26px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">{title}</h2>
          <p className="mt-1 max-w-2xl text-xs leading-[18px] text-[var(--text-secondary)]">{description}</p>
        </div>
        {action}
      </header>
      <div className="analytics-panel__body">{children}</div>
      {coverage && <footer className="border-t border-[var(--border-subtle)] px-4 py-3 text-xs leading-[18px] text-[var(--text-secondary)] sm:px-6">{coverage}</footer>}
    </section>
  );
}

export function AnalyticsSkeleton({ label = "Loading visual intelligence" }: { label?: string }) {
  return (
    <section className="analytics-panel min-h-[300px]" aria-label={label} aria-busy="true">
      <div className="analytics-panel__header">
        <div className="w-full space-y-3">
          <div className="skeleton-shimmer h-3 w-28 rounded" />
          <div className="skeleton-shimmer h-5 w-52 rounded" />
          <div className="skeleton-shimmer h-3 w-4/5 rounded" />
        </div>
      </div>
      <div className="grid min-h-[220px] place-items-center p-5">
        <div className="skeleton-shimmer h-40 w-40 rounded-full" />
      </div>
    </section>
  );
}

export function AnalyticsEmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="relative grid min-h-[220px] place-items-center overflow-hidden rounded-[var(--radius-xl)] border border-dashed border-[var(--border-default)] bg-[var(--surface-secondary)] p-6 text-center">
      <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-40 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 [background:radial-gradient(closest-side,var(--brand-glow),transparent)]" />
      <div className="relative">
        <span className="mx-auto grid h-11 w-11 place-items-center rounded-[var(--radius-lg)] border border-[var(--brand-200)] bg-[var(--surface-primary)] text-[var(--brand-600)] shadow-[0_10px_24px_-16px_var(--brand-500)]"><BarChart3 size={20} /></span>
        <p className="mt-3 text-[14px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">{title}</p>
        <p className="mx-auto mt-1 max-w-sm text-[12px] leading-5 text-[var(--text-muted)]">{description}</p>
      </div>
    </div>
  );
}

class AnalyticsBoundaryImpl extends Component<{ children: ReactNode; fallback?: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Analytics panel rendering failed", { message: error.message, componentStack: info.componentStack });
  }

  render() {
    if (this.state.failed) {
      return this.props.fallback ?? (
        <div className="alert-panel alert-panel--warning" role="status">
          <AlertTriangle size={17} className="mt-0.5 shrink-0" />
          <span>The visual summary is unavailable. Operational cards and actions remain available.</span>
        </div>
      );
    }
    return this.props.children;
  }
}

export function AnalyticsBoundary({ children, fallback }: { children: ReactNode; fallback?: ReactNode }) {
  return <AnalyticsBoundaryImpl fallback={fallback}>{children}</AnalyticsBoundaryImpl>;
}

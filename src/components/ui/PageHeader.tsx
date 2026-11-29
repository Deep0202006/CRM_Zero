"use client";

import React from "react";

interface PageHeaderProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  eyebrow?: React.ReactNode;
  icon?: React.ReactNode;
  actions?: React.ReactNode;
  meta?: React.ReactNode;
  className?: string;
}

export function PageHeader({
  title,
  description,
  eyebrow,
  icon,
  actions,
  meta,
  className = "",
}: PageHeaderProps) {
  return (
    <header className={`relative flex flex-col gap-4 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-5 lg:flex-row lg:items-end lg:justify-between lg:p-6 ${className}`}>
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px [background:var(--gradient-hairline)]" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 h-56 w-56 rounded-full [background:var(--surface-brand-haze-medium)] blur-2xl" />
      <div className="relative min-w-0">
        {(eyebrow || icon) && (
          <div className="mb-2 flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[var(--text-muted)]">
            {icon && <span className="shrink-0 text-[var(--signal)] [&_svg]:size-3.5">{icon}</span>}
            {eyebrow && <span>{eyebrow}</span>}
          </div>
        )}
        <h1 className="max-w-4xl text-[28px] font-semibold leading-[34px] tracking-[-0.035em] text-[var(--text-primary)] sm:text-[30px]">
          {title}
        </h1>
        {description && (
          <p className="mt-1.5 max-w-3xl text-[13px] leading-5 text-[var(--text-secondary)]">
            {description}
          </p>
        )}
        {meta && <div className="mt-3 flex flex-wrap items-center gap-2">{meta}</div>}
      </div>
      {actions && <div className="relative flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}

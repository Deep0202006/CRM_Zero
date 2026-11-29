"use client";

import React from "react";

interface MetricCardProps {
  label: React.ReactNode;
  value: React.ReactNode;
  icon?: React.ReactNode;
  note?: React.ReactNode;
  trend?: React.ReactNode;
  tone?: "brand" | "neutral" | "success" | "warning" | "danger" | "info";
  /** When true the accent bar draws in. Use it once the real value is known. */
  ready?: boolean;
  className?: string;
}

const toneStyles = {
  brand: "text-[var(--signal)]",
  neutral: "text-[var(--text-muted)]",
  success: "text-[var(--status-success)]",
  warning: "text-[var(--status-warning)]",
  danger: "text-[var(--status-danger)]",
  info: "text-[var(--status-info)]",
};

export function MetricCard({ label, value, icon, note, trend, tone = "brand", ready = true, className = "" }: MetricCardProps) {
  return (
    <article className={`metric-card flex flex-col justify-between gap-4 ${className}`} data-tone={tone} data-ready={ready ? "true" : "false"}>
      <div className="relative flex items-start justify-between gap-3">
        <span className="metric-card__label">{label}</span>
        {icon && (
          <span className="metric-card__icon shrink-0 [&_svg]:size-4" aria-hidden="true">
            {icon}
          </span>
        )}
      </div>
      <div className="relative">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="metric-card__value">{value}</span>
          {trend && <span className={`text-[11.5px] font-semibold ${toneStyles[tone]}`}>{trend}</span>}
        </div>
        {note && <p className="mt-1.5 text-[11.5px] leading-4 text-[var(--text-muted)]">{note}</p>}
      </div>
    </article>
  );
}

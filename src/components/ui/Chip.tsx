"use client";

import React from "react";

export interface ChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "success" | "warning" | "danger" | "info" | "neutral" | "brand" | "pending";
  size?: "sm" | "md";
  dot?: boolean;
}

export function Chip({ children, variant = "neutral", size = "md", dot = false, className = "", ...props }: ChipProps) {
  const baseStyles = "inline-flex max-w-full items-center rounded-[var(--radius-sm)] border font-medium leading-none";
  const sizeStyles = {
    sm: "min-h-5 gap-1.5 px-1.5 py-[3px] text-[10.5px]",
    md: "min-h-6 gap-1.5 px-2 py-1 text-[11px]",
  };
  const variantStyles = {
    success: "border-[color-mix(in_srgb,var(--status-success)_24%,transparent)] bg-[var(--status-success-soft)] text-[var(--status-success)]",
    warning: "border-[color-mix(in_srgb,var(--status-warning)_24%,transparent)] bg-[var(--status-warning-soft)] text-[var(--status-warning)]",
    danger: "border-[color-mix(in_srgb,var(--status-danger)_24%,transparent)] bg-[var(--status-danger-soft)] text-[var(--status-danger)]",
    info: "border-[color-mix(in_srgb,var(--status-info)_24%,transparent)] bg-[var(--status-info-soft)] text-[var(--status-info)]",
    neutral: "border-[var(--border-default)] bg-[var(--surface-secondary)] text-[var(--text-secondary)]",
    brand: "border-[color-mix(in_srgb,var(--signal)_22%,transparent)] bg-[var(--signal-soft)] text-[var(--signal-strong)]",
    pending: "border-[color-mix(in_srgb,var(--status-pending)_24%,transparent)] bg-[var(--status-pending-soft)] text-[var(--status-pending)]",
  };
  const dotColors = {
    success: "bg-[var(--status-success)]",
    warning: "bg-[var(--status-warning)]",
    danger: "bg-[var(--status-danger)]",
    info: "bg-[var(--status-info)]",
    neutral: "bg-[var(--status-neutral)]",
    brand: "bg-[var(--signal)]",
    pending: "bg-[var(--status-pending)]",
  };

  return (
    <span className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`} {...props}>
      {dot && <span className={`h-1 w-1 shrink-0 rounded-full ${dotColors[variant]}`} aria-hidden="true" />}
      <span className="truncate">{children}</span>
    </span>
  );
}

"use client";

import Image from "next/image";

interface AppLogoProps {
  collapsed?: boolean;
  inverse?: boolean;
  className?: string;
}

export function AppLogo({ collapsed = false, inverse = false, className = "" }: AppLogoProps) {
  return (
    <div className={`flex min-w-0 items-center gap-2.5 ${className}`} aria-label="ZeroData CRM">
      <span
        className={`grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-[7px] ${
          inverse
            ? "bg-white"
            : "border border-[var(--border-default)] bg-[var(--surface-primary)]"
        }`}
      >
        <Image src="/logo-icon.png" alt="" width={28} height={28} className="h-7 w-7 object-cover" priority />
      </span>
      {!collapsed && (
        <span className="min-w-0 leading-none">
          <span
            className={`block truncate text-[13px] font-bold tracking-[0.13em] ${
              inverse ? "text-white" : "text-[var(--text-primary)]"
            }`}
          >
            ZERODATA
          </span>
          <span
            className={`mt-1 block truncate text-[9px] font-medium uppercase tracking-[0.14em] ${
              inverse ? "text-[var(--text-inverse-muted)]" : "text-[var(--text-muted)]"
            }`}
          >
            Operations CRM
          </span>
        </span>
      )}
    </div>
  );
}

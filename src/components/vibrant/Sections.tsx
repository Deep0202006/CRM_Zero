"use client";

import React from "react";
import { CheckTickCircleIcon } from "@pikaicons/core-free";
import { Icon } from "./Icon";
import s from "./vibrant.module.css";

export interface CtaBandProps {
  title: React.ReactNode;
  copy?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}

export function CtaBand({ title, copy, actions, className = "" }: CtaBandProps) {
  return (
    <section className={`${s.ctaBand} ${className}`}>
      <div className={s.ctaBandInner}>
        <div>
          <h2 className={s.ctaTitle}>{title}</h2>
          {copy && <p className={s.ctaCopy}>{copy}</p>}
        </div>
        {actions && <div className={s.ctaActions}>{actions}</div>}
      </div>
    </section>
  );
}

export interface SparklineProps {
  values: number[];
  tone?: "brand" | "aqua" | "lilac" | "warm";
  activeIndex?: number;
  height?: number;
  label?: string;
}

/** Compact bar sparkline. Bars scale to the series peak; the active bar is emphasised. */
export function Sparkline({ values, tone = "brand", activeIndex, height = 52, label }: SparklineProps) {
  const peak = Math.max(...values, 1);
  return (
    <div
      className={s.sparkline}
      style={{ height }}
      data-tone={tone === "brand" ? undefined : tone}
      role="img"
      aria-label={label ?? `Trend across ${values.length} points`}
    >
      {values.map((value, index) => (
        <span
          key={index}
          style={{
            height: `${Math.max((value / peak) * 100, 6)}%`,
            opacity: activeIndex === undefined || activeIndex === index ? 1 : 0.45,
          }}
        />
      ))}
    </div>
  );
}

export interface StageMeterProps {
  label: React.ReactNode;
  value: React.ReactNode;
  percent: number;
  color?: string;
}

export function StageMeter({ label, value, percent, color = "var(--brand-500)" }: StageMeterProps) {
  const clamped = Math.max(0, Math.min(100, percent));
  return (
    <div className={s.stageMeter}>
      <div className={s.stageMeterHead}>
        <span className={s.stageMeterLabel}>{label}</span>
        <span className={s.stageMeterValue}>{value}</span>
      </div>
      <div
        className={s.stageMeterTrack}
        role="progressbar"
        aria-label={typeof label === "string" ? label : undefined}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={clamped}
      >
        <span className={s.stageMeterFill} style={{ width: `${clamped}%`, background: color }} />
      </div>
    </div>
  );
}

const FOOTER_COLUMNS_DEFAULT = [
  {
    title: "Workspace",
    links: [
      { label: "My Day", href: "/my-day" },
      { label: "Call logs", href: "/call-logs" },
      { label: "Field visits", href: "/visits" },
      { label: "Support", href: "/support" },
    ],
  },
  {
    title: "Operations",
    links: [
      { label: "Onboarding", href: "/onboarding" },
      { label: "Mappings", href: "/mappings" },
      { label: "Payments", href: "/payments" },
      { label: "Attendance", href: "/attendance" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign in", href: "/login" },
      { label: "Help", href: "/support" },
    ],
  },
];

export interface FooterProps {
  brand?: React.ReactNode;
  blurb?: React.ReactNode;
  columns?: { title: string; links: { label: string; href: string }[] }[];
  wordmark?: string;
  className?: string;
}

export function Footer({ brand, blurb, columns = FOOTER_COLUMNS_DEFAULT, wordmark, className = "" }: FooterProps) {
  const year = new Date().getFullYear();
  const wordmarkRef = React.useRef<HTMLDivElement | null>(null);

  // Animate the oversized wordmark the first time it scrolls into view.
  React.useEffect(() => {
    const node = wordmarkRef.current;
    if (!node) return;
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      node.dataset.shown = "true";
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          node.dataset.shown = "true";
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [wordmark]);

  return (
    <footer className={`${s.footer} ${className}`}>
      <div className={s.footerInner}>
        <div className={s.footerBrand}>
          {brand}
          {blurb && <p className={s.footerBlurb}>{blurb}</p>}
        </div>
        <div className={s.footerCols}>
          {columns.map((column) => (
            <div key={column.title}>
              <p className={s.footerColTitle}>{column.title}</p>
              <div className={s.footerLinks}>
                {column.links.map((link) => (
                  <a key={`${column.title}-${link.label}`} href={link.href}>
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      {wordmark && (
        <div ref={wordmarkRef} className={s.footerWordmark} aria-hidden="true">
          <span className={s.footerWordmarkText}>{wordmark}</span>
        </div>
      )}
      <div className={s.footerMeta}>
        <span>
          <Icon icon={CheckTickCircleIcon} size={12} style={{ display: "inline", verticalAlign: "-1px", marginRight: 6 }} />
          © {year} ZeroData. All rights reserved.
        </span>
        <div className={s.footerMetaLinks}>
          <a href="#security">Privacy</a>
          <a href="#security">Terms</a>
          <a href="#security">Security</a>
        </div>
      </div>
    </footer>
  );
}

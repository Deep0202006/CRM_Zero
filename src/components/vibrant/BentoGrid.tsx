"use client";

import React from "react";
import { CheckTickCircleIcon } from "@pikaicons/core-free";
import { Icon } from "./Icon";
import s from "./vibrant.module.css";

export interface BentoCardProps {
  title?: React.ReactNode;
  copy?: React.ReactNode;
  icon?: React.ReactNode;
  list?: React.ReactNode[];
  stat?: { value: React.ReactNode; label?: React.ReactNode };
  children?: React.ReactNode;
  span?: 2 | 3 | 4 | 6;
  tone?: "plain" | "ink" | "tint" | "warm";
  className?: string;
}

export function BentoCard({
  title,
  copy,
  icon,
  list,
  stat,
  children,
  span = 2,
  tone = "plain",
  className = "",
}: BentoCardProps) {
  return (
    <article
      className={`${s.bentoCard} ${className}`}
      data-span={span}
      data-tone={tone === "plain" ? undefined : tone}
    >
      {icon && (
        <span className={s.bentoIcon} aria-hidden="true">
          {icon}
        </span>
      )}
      {title && <h3 className={s.bentoTitle}>{title}</h3>}
      {copy && <p className={s.bentoCopy}>{copy}</p>}
      {list?.length ? (
        <ul className={s.bentoList}>
          {list.map((item, index) => (
            <li key={index}>
              <Icon icon={CheckTickCircleIcon} size={13} strokeWidth={2.2} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {stat && (
        <div className={s.bentoStat}>
          <span className={s.bentoStatValue}>{stat.value}</span>
          {stat.label && <span className={s.bentoStatLabel}>{stat.label}</span>}
        </div>
      )}
      {children}
    </article>
  );
}

export interface BentoGridProps {
  children: React.ReactNode;
  className?: string;
}

export function BentoGrid({ children, className = "" }: BentoGridProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  // Reveal the set once, in reading order, when it enters view.
  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce || typeof IntersectionObserver === "undefined") {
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
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${s.bento} ${className}`}>
      {children}
    </div>
  );
}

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
  const [selected, setSelected] = React.useState(false);

  return (
    <article
      className={`${s.bentoCard} ${className}`}
      data-span={span}
      data-tone={tone === "plain" ? undefined : tone}
      data-selected={selected ? "true" : "false"}
      tabIndex={0}
      role="group"
      aria-pressed={selected}
      onClick={() => setSelected((value) => !value)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setSelected((value) => !value);
        }
        if (event.key === "Escape") setSelected(false);
      }}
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
  return <div className={`${s.bento} ${className}`}>{children}</div>;
}

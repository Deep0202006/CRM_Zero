"use client";

import React from "react";
import { CheckTickCircleIcon, SparkleAi01Icon } from "@pikaicons/core-free";
import { Icon } from "./Icon";
import s from "./vibrant.module.css";

export interface HeroProps {
  eyebrow?: React.ReactNode;
  /** Two-line headline: `lead` renders in ink, `accent` in the aurora gradient. */
  headline: { lead: React.ReactNode; accent?: React.ReactNode };
  lede?: React.ReactNode;
  actions?: React.ReactNode;
  notes?: React.ReactNode[];
  visual?: React.ReactNode;
  align?: "split" | "center";
  className?: string;
}

export function Hero({
  eyebrow,
  headline,
  lede,
  actions,
  notes,
  visual,
  align = "split",
  className = "",
}: HeroProps) {
  return (
    <section className={`${s.hero} ${className}`}>
      <div className={s.heroAurora} aria-hidden="true" />
      <div className={s.heroGridLines} aria-hidden="true" />
      <div className={s.heroInner} data-align={align === "center" ? "center" : undefined}>
        <div className={s.heroCopy}>
          {eyebrow && (
            <span className={s.eyebrow}>
              <span className={s.eyebrowMark} aria-hidden="true">
                <Icon icon={SparkleAi01Icon} size={10} strokeWidth={2.4} />
              </span>
              {eyebrow}
            </span>
          )}
          <h1 className={s.headline}>
            {headline.lead}
            {headline.accent && <span className={s.headlineAccent}>{headline.accent}</span>}
          </h1>
          {lede && <p className={s.lede}>{lede}</p>}
          {actions && <div className={s.actions}>{actions}</div>}
          {notes?.length ? (
            <ul className={s.heroNotes}>
              {notes.map((note, index) => (
                <li key={index}>
                  <Icon icon={CheckTickCircleIcon} size={14} strokeWidth={2.2} />
                  {note}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        {visual && (
          <div className={s.heroVisual} aria-hidden="true">
            {visual}
          </div>
        )}
      </div>
    </section>
  );
}

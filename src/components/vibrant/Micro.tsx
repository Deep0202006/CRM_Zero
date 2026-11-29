"use client";

import React from "react";
import { Icon } from "./Icon";
import { ChevronDownIcon, PlusIcon } from "@pikaicons/core-free";
import s from "./micro.module.css";

/* Microinteraction primitives.
   Rule: content must be fully visible without JS. Motion is additive only.
   We never start hidden and hope JS runs — that is how sections vanish. */

/** Rises a section the first time it enters view.
 *  Content is always rendered visible; the animation only decorates it. */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = React.useState(false);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    // No animation path: the element is already visible via CSS defaults.
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${s.reveal} ${className}`}
      data-shown={shown ? "true" : "false"}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/** Number that counts up on first view. Renders the final value until armed. */
export function CountUp({
  to,
  duration = 1000,
  decimals = 0,
  prefix = "",
  suffix = "",
  className = "",
}: {
  to: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const [value, setValue] = React.useState(to);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") return;

    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(to * eased);
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        setValue(0);
        frame = requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, duration]);

  return (
    <span ref={ref} className={`${s.countUp} ${className}`}>
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/** Cursor spotlight for cards. Writes CSS vars only — no re-render. */
export function Spotlight({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement | null>(null);

  const onMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    node.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };

  return (
    <div ref={ref} onMouseMove={onMove} className={`${s.spotlight} ${className}`}>
      <span className={s.spotlightGlow} aria-hidden="true" />
      {children}
    </div>
  );
}

/** Accessible FAQ disclosure. */
export function Accordion({
  items,
  defaultOpen = 0,
}: {
  items: { q: React.ReactNode; a: React.ReactNode }[];
  defaultOpen?: number | null;
}) {
  const [open, setOpen] = React.useState<number | null>(defaultOpen);

  return (
    <div className={s.accordion}>
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={index} className={s.accordionItem} data-open={isOpen}>
            <button
              type="button"
              className={s.accordionTrigger}
              aria-expanded={isOpen}
              aria-controls={`micro-answer-${index}`}
              onClick={() => setOpen(isOpen ? null : index)}
            >
              <span>{item.q}</span>
              <span className={s.accordionIcon} aria-hidden="true">
                <Icon icon={isOpen ? PlusIcon : ChevronDownIcon} size={15} strokeWidth={2} />
              </span>
            </button>
            <div className={s.accordionPanel} id={`micro-answer-${index}`} role="region">
              <div className={s.accordionInner}>
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Seamless logo/feature ticker. */
export function Marquee({ items }: { items: React.ReactNode[] }) {
  return (
    <div className={s.marquee} aria-hidden="true">
      <div className={s.marqueeTrack}>
        {[...items, ...items].map((item, index) => (
          <span key={index} className={s.marqueeItem}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

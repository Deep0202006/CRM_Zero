"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./AppBootSplash.module.css";

/** How long the boot splash (and its logo) stays on screen. */
export const BOOT_SPLASH_MS = 1600;

export function AppBootSplash() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const automated =
      typeof navigator !== "undefined" && navigator.webdriver === true;
    const duration = automated ? 0 : BOOT_SPLASH_MS;
    const timer = window.setTimeout(() => setHidden(true), duration);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      className={`${styles.splash} ${hidden ? styles.hidden : ""}`}
      aria-hidden="true"
    >
      <div className={styles.mark}>
        <span className={styles.ring} />
        <Image
          src="/logo-icon.png"
          alt=""
          width={72}
          height={72}
          priority
          className={styles.logo}
        />
      </div>
      <p className={styles.word}>ZERODATA</p>
      <p className={styles.tag}>Operations CRM</p>
      <span className={styles.bar}>
        <span className={styles.barFill} />
      </span>
    </div>
  );
}

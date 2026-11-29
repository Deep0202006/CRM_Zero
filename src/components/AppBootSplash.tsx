"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./AppBootSplash.module.css";

/** How long the boot splash (and its logo) stays on screen. */
export const BOOT_SPLASH_MS = 1400;

export function AppBootSplash() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const automated =
      typeof navigator !== "undefined" && navigator.webdriver === true;
    const timer = window.setTimeout(
      () => setHidden(true),
      automated ? 0 : BOOT_SPLASH_MS,
    );
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      className={`${styles.splash} ${hidden ? styles.hidden : ""}`}
      aria-hidden="true"
    >
      <span className={styles.lockup}>
        <Image
          src="/logo-icon.png"
          alt=""
          width={40}
          height={40}
          priority
          className={styles.logo}
        />
        <span className={styles.type}>
          <span className={styles.word}>ZERODATA</span>
          <span className={styles.tag}>Operations CRM</span>
        </span>
      </span>
      <span className={styles.bar}>
        <span className={styles.barFill} />
      </span>
    </div>
  );
}

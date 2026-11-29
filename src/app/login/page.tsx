"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  CheckTickCircleIcon,
  EnvelopeIcon,
  LockCloseIcon,
  ShieldCheckIcon,
  SparkleAi01Icon,
} from "@pikaicons/core-free";
import { useAuth } from "@/context/AuthContext";
import { db } from "@/lib/db";
import { supabase } from "@/lib/supabaseClient";
import { Icon } from "@/components/vibrant/Icon";
import styles from "./page.module.css";

export default function LoginPage() {
  const { currentUser, login, isErpPartnerViewer } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  // Local submit state. The shared `isLoading` also covers session restore and
  // stays true on first paint, which would disable the button before any submit.
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!currentUser) return;
    if (isErpPartnerViewer) { window.location.href = "/erp/distributors"; return; }
    const todayStr = new Date().toISOString().slice(0, 10);
    db.attendance
      .where("[user_id+date]")
      .equals([currentUser.user_id, todayStr])
      .first()
      .then((record) => {
        window.location.href = record ? "/my-day" : "/attendance";
      })
      .catch(() => {
        window.location.href = "/attendance";
      });
  }, [currentUser, isErpPartnerViewer]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    setErrorMsg(null);
    if (!email.trim() || !password.trim()) {
      setErrorMsg("Enter your ZeroData username and access password.");
      return;
    }
    setSubmitting(true);
    try {
      const success = await login(email, password);
      if (success) {
        const userId = (await supabase.auth.getUser()).data.user?.id;
        const caps = userId ? await db.user_capabilities.where("user_id").equals(userId).toArray() : [];
        window.location.href = caps.some((capability) => capability.capability_code === "erp_partner_viewer") ? "/erp/distributors" : "/attendance";
        return;
      }
      setErrorMsg("We could not verify these credentials. Check the username and password, then try again.");
      setSubmitting(false);
    } catch {
      setErrorMsg("Sign-in could not complete. Check your connection and try again.");
      setSubmitting(false);
    }
  };

  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <aside className={styles.brand}>
          <div className={styles.brandGrid} aria-hidden="true" />

          <Link href="/" className={styles.logoLink} aria-label="Back to the ZeroData overview">
            <Image src="/logo-wordmark.png" alt="ZeroData" width={300} height={56} className={styles.logo} priority />
          </Link>

          <div className={styles.brandBody}>
            <span className={styles.kicker}>
              <Icon icon={SparkleAi01Icon} size={12} />
              Operations console
            </span>
            <h1 className={styles.brandTitle}>
              Your data
              <span className={styles.brandTitleAccent}>is yours.</span>
            </h1>
            <p className={styles.brandCopy}>
              Field visits, client support, onboarding, and collections run from one
              workspace — with every write confirmed and every action attributed.
            </p>

            <ul className={styles.brandPoints}>
              {[
                "Confirmed sync across every record",
                "Capability-scoped access",
                "Works offline, reconciles safely",
              ].map((point) => (
                <li key={point}>
                  <Icon icon={CheckTickCircleIcon} size={14} />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <dl className={styles.brandMeta}>
            <div>
              <dt>Record</dt>
              <dd>Leads &amp; calls</dd>
            </div>
            <div>
              <dt>Resolve</dt>
              <dd>Client support</dd>
            </div>
            <div>
              <dt>Verify</dt>
              <dd>Field visits</dd>
            </div>
          </dl>
        </aside>

        <section className={styles.formPanel} aria-labelledby="login-title">
          <Link href="/" className={styles.back}>
            <Icon icon={ArrowRightIcon} size={14} style={{ transform: "rotate(180deg)" }} />
            Back to the overview
          </Link>

          <div className={styles.formInner}>
            <span className={styles.formMark} aria-hidden="true">
              <Icon icon={ShieldCheckIcon} size={18} />
            </span>
            <h2 id="login-title" className={styles.title}>Sign in to your account</h2>
            <p className={styles.subtitle}>Use the credentials issued by your administrator.</p>

            <form onSubmit={handleSubmit} className={styles.form} noValidate>
              {errorMsg && (
                <div className={styles.errorBanner} role="alert">
                  {errorMsg}
                </div>
              )}

              <div className={styles.field}>
                <label htmlFor="email" className={styles.label}>Username</label>
                <div className={styles.inputWrap}>
                  <span className={styles.inputIcon} aria-hidden="true">
                    <Icon icon={EnvelopeIcon} size={16} />
                  </span>
                  <input
                    id="email"
                    name="username"
                    type="text"
                    autoComplete="username"
                    spellCheck={false}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your.name"
                    className={`${styles.input} ${styles.inputWithIcon}`}
                    required
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="password" className={styles.label}>Password</label>
                <div className={styles.inputWrap}>
                  <span className={styles.inputIcon} aria-hidden="true">
                    <Icon icon={LockCloseIcon} size={16} />
                  </span>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className={`${styles.input} ${styles.inputWithIcon} ${styles.inputWithAction}`}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className={styles.inputEye}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className={styles.loginButton}
                disabled={submitting}
                aria-busy={submitting || undefined}
              >
                {submitting && <span className={styles.spinner} aria-hidden="true" />}
                {submitting ? "Signing in" : "Sign in"}
                {!submitting && <Icon icon={ArrowRightIcon} size={15} />}
              </button>
            </form>

            <p className={styles.helper}>
              Access is managed by your administrator. Closing the browser does not complete attendance.
            </p>

            <div className={styles.metaRow}>
              <span className={styles.metaItem}>
                <Icon icon={ShieldCheckIcon} size={12} />
                Secure workspace
              </span>
              <span>V 1.0.1</span>
            </div>
          </div>
        </section>
      </div>

      <footer className={styles.footer}>
        © ZeroData Technology · Your data is yours.
      </footer>
    </main>
  );
}

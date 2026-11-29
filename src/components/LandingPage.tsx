"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckTickCircleIcon,
  ClockIcon,
  DatabaseIcon,
  GraphTrendLineIcon,
  HeadphonesIcon,
  LinkSlantIcon,
  MapPinIcon,
  PhoneIcon,
  RefreshIcon,
  ShieldCheckIcon,
  TagIcon,
  UserCircleIcon,
  WalletIcon,
} from "@pikaicons/core-free";
import { Icon } from "@/components/vibrant/Icon";
import { Hero } from "@/components/vibrant/Hero";
import { BentoCard, BentoGrid } from "@/components/vibrant/BentoGrid";
import { CtaBand, Footer } from "@/components/vibrant/Sections";
import { Accordion, Reveal, Spotlight } from "@/components/vibrant/Micro";
import { ButtonLink } from "@/components/ui/Button";
import styles from "./LandingPage.module.css";

const STEPS = [
  {
    title: "Record the work",
    copy: "Log call outcomes, schedule the next follow-up, and keep a confirmed history that survives a dropped network.",
    icon: PhoneIcon,
    rows: [
      { label: "Sunrise Traders", value: "Outcome logged", tone: "success" },
      { label: "Metro Distributors", value: "Follow-up 12 Jun", tone: "warning" },
      { label: "New Retail Co.", value: "No response", tone: "muted" },
    ],
  },
  {
    title: "Resolve the queue",
    copy: "Assign client issues, add resolution notes, and keep the next step visible to every agent who touches the account.",
    icon: HeadphonesIcon,
    rows: [
      { label: "Invoice mismatch", value: "In progress", tone: "warning" },
      { label: "Delivery delay", value: "Resolved", tone: "success" },
      { label: "Login issue", value: "Assigned", tone: "info" },
    ],
  },
  {
    title: "Verify the visit",
    copy: "Selfie clock-in, visit evidence, and distributor checks are stored with the same client identity as the work that follows.",
    icon: MapPinIcon,
    rows: [
      { label: "Clock-in", value: "Confirmed", tone: "success" },
      { label: "Visit evidence", value: "2 photos", tone: "info" },
      { label: "Distributor check", value: "Verified", tone: "success" },
    ],
  },
];

/* The eight modules, grouped by the job they do. Grouping is the only new
   claim here — every module below already exists in the workspace. */
const MODULE_GROUPS = [
  {
    title: "Face the client",
    modules: [
      { label: "Call logs", note: "Outcome and next step", icon: PhoneIcon },
      { label: "Client support", note: "Queue and resolution", icon: HeadphonesIcon },
      { label: "Field visits", note: "Check-in with evidence", icon: MapPinIcon },
    ],
  },
  {
    title: "Move the money",
    modules: [
      { label: "Collections", note: "Traceable to a person", icon: WalletIcon },
      { label: "Renewals", note: "Due dates in order", icon: RefreshIcon },
      { label: "Onboarding", note: "Stage-by-stage pipeline", icon: TagIcon },
    ],
  },
  {
    title: "Hold the line",
    modules: [
      { label: "Attendance", note: "Clock-in and presence", icon: ClockIcon },
      { label: "Routing", note: "Mapped distributor links", icon: LinkSlantIcon },
    ],
  },
];

const SECURITY = [
  {
    title: "Local-first records",
    copy: "Work is written locally first, then reconciled with the server when the connection allows it.",
    icon: DatabaseIcon,
  },
  {
    title: "Confirmed sync",
    copy: "A queued write is not treated as confirmed until the server acknowledges that exact record.",
    icon: CheckTickCircleIcon,
  },
  {
    title: "Managed access",
    copy: "Access is scoped by capability, so each team sees the work they are responsible for.",
    icon: ShieldCheckIcon,
  },
];

const FAQS = [
  {
    q: "Who is ZeroData CRM built for?",
    a: "Teams running distribution and retail operations: field representatives logging visits, support staff resolving client issues, onboarding teams moving leads, and managers who need an accurate read on the day.",
  },
  {
    q: "Does it work without a reliable connection?",
    a: "Yes. Field visits check in on-site and queue locally when the network drops, then sync safely when it returns. The queue stays visible and failures are kept for review rather than silently dropped.",
  },
  {
    q: "How are payments and receivables handled?",
    a: "Collections trace to a specific distributor, amount, and confirming action. A payment matched in the workspace is the same record management reviews later.",
  },
  {
    q: "Can I trust the numbers on the dashboard?",
    a: "Every chart reconciles to the records it was built from. When they do not reconcile, the chart says so instead of showing a plausible total.",
  },
  {
    q: "Who can see what?",
    a: "Access is capability-scoped. A representative sees their own calls and visits; managers and administrators see the wider operational picture.",
  },
];

/* One record, read four ways. These lanes describe the shared identity model —
   they are a diagram of the record, not a claim about live business totals. */
const RECORD_LANES = [
  { role: "Field", action: "Checked in", detail: "Visit evidence attached", state: "Verified" },
  { role: "Support", action: "Raised", detail: "Issue resolved on the same row", state: "Resolved" },
  { role: "Onboarding", action: "Advanced", detail: "Stage moved without re-entry", state: "Installed" },
  { role: "Management", action: "Reviewed", detail: "Coverage read from the same row", state: "In view" },
];

const ROLES = [
  {
    name: "Field",
    writes: "Visits, evidence, clock-in",
    reads: "Assigned accounts and targets",
    icon: MapPinIcon,
  },
  {
    name: "Support",
    writes: "Queue, resolutions, follow-up",
    reads: "Every earlier touch on the record",
    icon: HeadphonesIcon,
  },
  {
    name: "Onboarding",
    writes: "Leads, mappings, installs",
    reads: "Field confirmations already logged",
    icon: LinkSlantIcon,
  },
  {
    name: "Management",
    writes: "Targets and task allocation",
    reads: "Coverage, collections, Team KPI",
    icon: GraphTrendLineIcon,
  },
];

const NAV_SECTIONS = [
  { id: "workflows", label: "How it works" },
  { id: "workspace", label: "Workspace" },
  { id: "security", label: "Security" },
  { id: "faq", label: "Questions" },
];

/** Sticky nav: condenses on scroll and reflects the section in view. */
function SiteNav() {
  const [stuck, setStuck] = React.useState(false);
  const [active, setActive] = React.useState<string>("");

  React.useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = NAV_SECTIONS
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    let observer: IntersectionObserver | undefined;
    if (sections.length && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (visible) setActive(visible.target.id);
        },
        { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] },
      );
      sections.forEach((section) => observer!.observe(section));
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  return (
    <header className={styles.nav} data-stuck={stuck ? "true" : "false"}>
      <Link href="/" aria-label="ZeroData home" className={styles.logoLink}>
        <Image
          src="/logo-wordmark.png"
          alt="ZeroData"
          width={300}
          height={56}
          className={styles.navLogo}
          style={{ height: "auto" }}
          priority
        />
      </Link>
      <nav className={styles.navLinks} aria-label="Landing sections">
        {NAV_SECTIONS.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={styles.navLink}
            data-active={active === section.id ? "true" : "false"}
          >
            {section.label}
          </a>
        ))}
      </nav>
      <div className={styles.navActions}>
        <Link href="/login" className={styles.navCta}>Sign in</Link>
      </div>
    </header>
  );
}

/*
 * Hero interactive: a working module board. Clicking a module swaps the record
 * shown beside it, so the hero demonstrates the "one record" idea instead of
 * mocking up an operating system chrome that does not exist.
 */
const HERO_MODULES = [
  {
    id: "calls",
    label: "Call logs",
    icon: PhoneIcon,
    lead: "Outcome and next step",
    rows: [
      { name: "Sunrise Traders", state: "Outcome logged", tone: "success" },
      { name: "Metro Distributors", state: "Follow-up 12 Jun", tone: "warning" },
      { name: "New Retail Co.", state: "No response", tone: "muted" },
    ],
  },
  {
    id: "support",
    label: "Client support",
    icon: HeadphonesIcon,
    lead: "Queue and resolution",
    rows: [
      { name: "Invoice mismatch", state: "In progress", tone: "warning" },
      { name: "Delivery delay", state: "Resolved", tone: "success" },
      { name: "Login issue", state: "Assigned", tone: "info" },
    ],
  },
  {
    id: "visits",
    label: "Field visits",
    icon: MapPinIcon,
    lead: "Check-in with evidence",
    rows: [
      { name: "Clock-in", state: "Confirmed", tone: "success" },
      { name: "Visit evidence", state: "2 photos", tone: "info" },
      { name: "Distributor check", state: "Verified", tone: "success" },
    ],
  },
  {
    id: "collections",
    label: "Collections",
    icon: WalletIcon,
    lead: "Traceable to a person",
    rows: [
      { name: "Metro Distributors", state: "Matched", tone: "success" },
      { name: "Sunrise Traders", state: "Due 14 Jun", tone: "warning" },
      { name: "Northline Supply", state: "Confirmed", tone: "success" },
    ],
  },
  {
    id: "onboarding",
    label: "Onboarding",
    icon: TagIcon,
    lead: "Stage-by-stage pipeline",
    rows: [
      { name: "Registration", state: "3 in stage", tone: "info" },
      { name: "Installation", state: "2 in stage", tone: "warning" },
      { name: "Payment", state: "1 in stage", tone: "success" },
    ],
  },
  {
    id: "attendance",
    label: "Attendance",
    icon: ClockIcon,
    lead: "Clock-in and presence",
    rows: [
      { name: "Field clock-in", state: "09:20", tone: "success" },
      { name: "Office clock-in", state: "09:41", tone: "success" },
      { name: "Unmarked", state: "2 members", tone: "muted" },
    ],
  },
];

function ModuleBoard() {
  const [activeId, setActiveId] = React.useState(HERO_MODULES[0].id);
  const active = HERO_MODULES.find((item) => item.id === activeId) ?? HERO_MODULES[0];

  return (
    <div className={styles.board}>
      <div className={styles.boardModules} role="tablist" aria-label="Workspace modules">
        {HERO_MODULES.map((module) => {
          const selected = module.id === activeId;
          const ModuleIcon = module.icon;
          return (
            <button
              key={module.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="board-panel"
              tabIndex={selected ? 0 : -1}
              className={styles.boardModule}
              data-active={selected ? "true" : "false"}
              onClick={() => setActiveId(module.id)}
              onKeyDown={(event) => {
                if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
                event.preventDefault();
                const index = HERO_MODULES.findIndex((item) => item.id === activeId);
                const next = event.key === "ArrowRight"
                  ? (index + 1) % HERO_MODULES.length
                  : (index - 1 + HERO_MODULES.length) % HERO_MODULES.length;
                setActiveId(HERO_MODULES[next].id);
                const buttons = event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
                buttons?.[next]?.focus();
              }}
            >
              <span className={styles.boardModuleIcon} aria-hidden="true">
                <Icon icon={ModuleIcon} size={16} />
              </span>
              <span className={styles.boardModuleLabel}>{module.label}</span>
            </button>
          );
        })}
      </div>

      <div className={styles.boardPanel} id="board-panel" role="tabpanel" aria-live="polite">
        <div className={styles.boardPanelHead}>
          <span className={styles.boardPanelTitle}>{active.label}</span>
          <span className={styles.boardPanelLead}>{active.lead}</span>
        </div>
        <ul className={styles.boardRows}>
          {active.rows.map((row) => (
            <li key={row.name} className={styles.boardRow}>
              <span className={styles.boardRowName}>{row.name}</span>
              <strong className={styles.boardRowState} data-tone={row.tone}>
                {row.state}
              </strong>
            </li>
          ))}
        </ul>
        <p className={styles.boardFoot}>
          <Icon icon={CheckTickCircleIcon} size={12} />
          Same client record across every module
        </p>
      </div>
    </div>
  );
}

export function LandingPage() {
  return (
    <main className={styles.page}>
      <SiteNav />

      <div className={styles.heroWrap}>
        <Hero
          eyebrow="ZeroData operations CRM"
          headline={{ lead: "Put your field", accent: "operations to work" }}
          lede="ZeroData CRM is the operations workspace for field, support, onboarding, and management teams. Record calls, resolve issues, verify visits, and keep collections moving in one place."
          actions={
            <>
              <ButtonLink href="/login" variant="gradient" size="lg" trailingIcon={<Icon icon={ArrowRightIcon} size={16} />}>
                Sign in
              </ButtonLink>
              <a href="#workflows" className={`vibrant-button vibrant-button--soft ${styles.ghostCta}`}>
                See how it works
              </a>
            </>
          }
          notes={["Field visits logged on-site", "Confirmed collections", "Capability-scoped access"]}
          visual={<ModuleBoard />}
        />
      </div>

      <section className={styles.moduleStrip} aria-label="Modules in use">
        <span className={styles.moduleStripLabel}>In the workspace</span>
        <ul className={styles.moduleStripList}>
          {[
            "Field visits", "Distributor renewals", "Payment collections", "Client support",
            "Team KPI", "Attendance", "Onboarding", "Call logs",
          ].map((label) => (
            <li key={label} className={styles.moduleStripItem}>
              <Icon icon={CheckTickCircleIcon} size={13} />
              {label}
            </li>
          ))}
        </ul>
      </section>

      <section id="workflows" className={styles.steps} aria-labelledby="steps-title">
        <Reveal>
          <div className={styles.sectionHead}>
            <h2 id="steps-title" className={styles.sectionTitle}>How it works</h2>
            <p className={styles.sectionCopy}>
              From the first call to a confirmed collection, the same client identity follows the work.
            </p>
          </div>
        </Reveal>

        <div className={styles.stepGrid}>
          {STEPS.map((step) => (
            <Spotlight key={step.title} className={styles.stepCard}>
              <span className={styles.stepIcon}>
                <Icon icon={step.icon} size={17} />
              </span>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepCopy}>{step.copy}</p>
              <div className={styles.stepVisual}>
                {step.rows.map((row) => (
                  <div key={row.label} className={styles.stepRow}>
                    <span>{row.label}</span>
                    <strong data-tone={row.tone}>{row.value}</strong>
                  </div>
                ))}
              </div>
            </Spotlight>
          ))}
        </div>
      </section>

      <section className={styles.bentoSection} aria-labelledby="bento-title">
        <Reveal>
          <div className={styles.sectionHead}>
            <span className={styles.sectionKicker}>One record, four teams</span>
            <h2 id="bento-title" className={styles.sectionTitle}>
              Everyone reads the same ledger
            </h2>
            <p className={styles.sectionCopy}>
              Four teams work one record. What the field writes, support reads before it
              replies — and management counts the same row, not a summary of it.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className={styles.ledger}>
            <div className={styles.ledgerRecord}>
              <div className={styles.ledgerRecordHead}>
                <span className={styles.ledgerRecordIcon} aria-hidden="true">
                  <Icon icon={UserCircleIcon} size={16} />
                </span>
                <span>
                  <span className={styles.ledgerRecordName}>Account · one client identity</span>
                  <span className={styles.ledgerRecordNote}>
                    The row every team reads and writes. No second sheet, no re-typed copy.
                  </span>
                </span>
              </div>

              <ul className={styles.ledgerLanes}>
                {RECORD_LANES.map((lane) => (
                  <li key={lane.role} className={styles.ledgerLane}>
                    <span className={styles.ledgerLaneRole}>{lane.role}</span>
                    <span className={styles.ledgerLaneBody}>
                      <span className={styles.ledgerLaneAction}>{lane.action}</span>
                      <span className={styles.ledgerLaneDetail}>{lane.detail}</span>
                    </span>
                    <span className={styles.ledgerLaneState}>{lane.state}</span>
                  </li>
                ))}
              </ul>

              <p className={styles.ledgerFoot}>
                <Icon icon={CheckTickCircleIcon} size={13} />
                Each lane is the same record, not a copy of it.
              </p>
            </div>

            <div className={styles.ledgerSide}>
              <h3 className={styles.ledgerSideTitle}>What one row prevents</h3>
              <ul className={styles.ledgerSideList}>
                <li>
                  <Icon icon={CheckTickCircleIcon} size={14} />
                  <span>
                    <strong>Re-entry.</strong> Support reads the visit before answering.
                  </span>
                </li>
                <li>
                  <Icon icon={CheckTickCircleIcon} size={14} />
                  <span>
                    <strong>Split truth.</strong> Management counts the same row the field wrote.
                  </span>
                </li>
                <li>
                  <Icon icon={CheckTickCircleIcon} size={14} />
                  <span>
                    <strong>Lost hand-offs.</strong> Onboarding inherits confirmed installs.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>

        <BentoGrid className={styles.roleBento}>
            <BentoCard
              span={4}
              tone="ink"
              icon={<Icon icon={ROLES[0].icon} size={18} />}
              title={ROLES[0].name}
              copy="Writes the visit. Every other team reads it."
            >
              <span className={styles.bentoChips} aria-hidden="true">
                <span>Check-in</span>
                <span>Evidence</span>
                <span>Clock-in</span>
              </span>
            </BentoCard>
            <BentoCard
              span={2}
              stat={{ value: "1", label: "client identity" }}
              copy="The row all four teams share."
            />
            <BentoCard
              span={2}
              icon={<Icon icon={ROLES[1].icon} size={18} />}
              title={ROLES[1].name}
              list={[
                `Reads: ${ROLES[1].reads}`,
                `Writes: ${ROLES[1].writes}`,
              ]}
            />
            <BentoCard
              span={2}
              tone="tint"
              icon={<Icon icon={ROLES[2].icon} size={18} />}
              title={ROLES[2].name}
              list={[
                `Reads: ${ROLES[2].reads}`,
                `Writes: ${ROLES[2].writes}`,
              ]}
            />
            <BentoCard
              span={2}
              tone="warm"
              icon={<Icon icon={ROLES[3].icon} size={18} />}
              title={ROLES[3].name}
              list={[
                `Reads: ${ROLES[3].reads}`,
                `Writes: ${ROLES[3].writes}`,
              ]}
            />
          </BentoGrid>
      </section>

      <section id="workspace" className={styles.darkSection} aria-labelledby="workspace-title">
        <div className={styles.darkInner}>
          <Reveal>
            <div className={styles.darkCopy}>
              <span className={styles.darkKicker}>The workspace</span>
              <h2 id="workspace-title" className={styles.darkTitle}>
                Eight modules.
                <span className={styles.darkTitleMuted}>One client identity.</span>
              </h2>
              <p className={styles.darkBody}>
                Calls, support, visits, collections, onboarding, attendance, renewals
                and routing all resolve to the same record, so a hand-off never turns
                into a re-entry.
              </p>
              <ul className={styles.darkPoints}>
                {[
                  "Access follows capability, not job title",
                  "A write counts only once the server confirms it",
                  "Failed syncs stay readable instead of vanishing",
                ].map((point) => (
                  <li key={point}>
                    <Icon icon={CheckTickCircleIcon} size={14} />
                    {point}
                  </li>
                ))}
              </ul>
              <ButtonLink href="/login" variant="gradient" size="lg" trailingIcon={<Icon icon={ArrowRightIcon} size={15} />}>
                Sign in to the workspace
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className={styles.capabilityPanel}>
              <div className={styles.capabilityHead}>
                <span>Capability set</span>
                <span className={styles.capabilityCount}>8 modules · 3 groups</span>
              </div>
              <div className={styles.capabilityGroups}>
                {MODULE_GROUPS.map((group) => (
                  <div key={group.title} className={styles.capabilityGroup}>
                    <p className={styles.capabilityGroupTitle}>{group.title}</p>
                    <ul className={styles.capabilityList}>
                      {group.modules.map((module) => (
                        <li key={module.label} className={styles.capability}>
                          <span className={styles.capabilityIcon} aria-hidden="true">
                            <Icon icon={module.icon} size={14} />
                          </span>
                          <span className={styles.capabilityText}>
                            <span className={styles.capabilityLabel}>{module.label}</span>
                            <span className={styles.capabilityNote}>{module.note}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="security" className={styles.security} aria-labelledby="security-title">
        <Reveal>
          <div className={styles.sectionHead}>
            <h2 id="security-title" className={styles.sectionTitle}>Your data is yours.</h2>
            <p className={styles.sectionCopy}>
              The workspace keeps working offline, but access to it is never assumed. Every write is confirmed, and every capability is managed.
            </p>
          </div>
        </Reveal>
        <div className={styles.securityGrid}>
          {SECURITY.map((item) => (
            <Spotlight key={item.title} className={styles.securityCard}>
              <span className={styles.securityIcon}>
                <Icon icon={item.icon} size={17} />
              </span>
              <h3 className={styles.securityTitle}>{item.title}</h3>
              <p className={styles.securityCopy}>{item.copy}</p>
            </Spotlight>
          ))}
        </div>
      </section>

      <section id="faq" className={styles.faqSection} aria-labelledby="faq-title">
        <div className={styles.faqGrid}>
          <Reveal>
            <div className={styles.faqAside}>
              <h2 id="faq-title" className={styles.sectionTitle}>Straight answers before you sign in</h2>
              <p className={styles.sectionCopy}>The operational details that usually need a call — answered here.</p>
              <div className={styles.faqCard}>
                <span className={styles.faqCardIcon}><Icon icon={CalendarIcon} size={16} /></span>
                <p className={styles.faqCardTitle}>Start from Today</p>
                <p className={styles.faqCardCopy}>Sign in and the highest-value actions are already ordered.</p>
                <Link href="/login" className={styles.faqCardLink}>
                  Open workspace <Icon icon={ArrowRightIcon} size={14} />
                </Link>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Accordion items={FAQS} />
          </Reveal>
        </div>
      </section>

      <div className={styles.ctaWrap}>
        <CtaBand
          title="Open the workspace and work the real numbers"
          copy="Sign in with your ZeroData credentials. Attendance, My Day, and the operating view are waiting on the other side."
          actions={
            <>
              <ButtonLink href="/login" variant="gradient" size="lg" trailingIcon={<Icon icon={ArrowRightIcon} size={16} />}>
                Open workspace
              </ButtonLink>
              <a href="#workflows" className={`vibrant-button vibrant-button--glass ${styles.ghostCta}`}>
                See how it works
              </a>
            </>
          }
        />
      </div>

      <div className={styles.footerWrap}>
        <Footer
          brand={
            <Image src="/logo-wordmark.png" alt="ZeroData" width={200} height={38} loading="eager" />
          }
          blurb="The operating record for field visits, distributor renewals, receivables, and the team that keeps them moving."
          wordmark="ZERODATA"
          columns={[
            {
              title: "Product",
              links: [
                { label: "How it works", href: "#workflows" },
                { label: "Workspace", href: "#workspace" },
                { label: "Security", href: "#security" },
                { label: "Questions", href: "#faq" },
              ],
            },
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
                { label: "Help & support", href: "/support" },
              ],
            },
          ]}
        />
      </div>
    </main>
  );
}

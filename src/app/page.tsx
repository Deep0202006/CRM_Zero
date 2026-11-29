"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Headphones,
  Link2,
  ListTodo,
  MessageSquare,
  PhoneCall,
  ShieldCheck,
  TrendingUp,
  UserPlus,
  Users,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { db } from "@/lib/db";
import { DashboardPageTemplate } from "@/components/templates/DashboardPageTemplate";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { MetricCard } from "@/components/ui/MetricCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { StageMeter } from "@/components/vibrant/Sections";

interface ActivityItem {
  id: string;
  type: "lead" | "query" | "call";
  title: string;
  detail: string;
  time: string;
  status: string;
  date: Date;
}

export default function HomePage() {
  const { currentUser, capabilities, isAdmin, hasOnboarding, hasSupport } = useAuth();
  const [totalLeads, setTotalLeads] = useState(0);
  const [conversionRate, setConversionRate] = useState(0);
  const [pendingQueries, setPendingQueries] = useState(0);
  const [activeUsersCount, setActiveUsersCount] = useState(0);
  const [recentActivities, setRecentActivities] = useState<ActivityItem[]>([]);
  const [mappedTasksCount, setMappedTasksCount] = useState(0);
  const [stageCounts, setStageCounts] = useState({ registration: 0, installation: 0, payment: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        if (!currentUser) return;
        const canViewTeamOperations = isAdmin || hasOnboarding || hasSupport;
        const visibleCalls = isAdmin
          ? db.call_logs.toArray()
          : db.call_logs.where("user_id").equals(currentUser.user_id).toArray();
        const visibleQueries = isAdmin || hasSupport
          ? db.client_queries.toArray()
          : db.client_queries.where("assigned_to").equals(currentUser.user_id).toArray();
        const visibleLeads = canViewTeamOperations
          ? db.leads.toArray()
          : db.leads.where("assigned_to").equals(currentUser.user_id).toArray();
        const visibleUsers = isAdmin || capabilities.includes("task_assigner")
          ? db.users.toArray()
          : db.users.where("user_id").equals(currentUser.user_id).toArray();
        const [leads, queries, calls, users] = await Promise.all([
          visibleLeads,
          visibleQueries,
          visibleCalls,
          visibleUsers,
        ]);

        setTotalLeads(leads.length);
        const convertedLeads = leads.filter((lead) =>
          ["Registration", "Installation", "Payment"].includes(lead.status)
        ).length;
        setConversionRate(leads.length ? Number(((convertedLeads / leads.length) * 100).toFixed(1)) : 0);
        setStageCounts({
          registration: leads.filter((lead) => lead.status === "Registration").length,
          installation: leads.filter((lead) => lead.status === "Installation").length,
          payment: leads.filter((lead) => lead.status === "Payment").length,
        });
        setPendingQueries(queries.filter((query) => query.problem_status !== "Resolved").length);
        setActiveUsersCount(users.filter((user) => user.is_active !== 0).length);

        const leadNames = new Map(leads.map((lead) => [lead.lead_id, lead.business_name]));
        const feed: ActivityItem[] = [];

        leads.slice().sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()).slice(0, 3).forEach((lead) => {
          const date = new Date(lead.created_at);
          feed.push({
            id: `lead-${lead.lead_id}`,
            type: "lead",
            title: lead.business_name,
            detail: "Lead record updated",
            time: date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            status: lead.status,
            date,
          });
        });

        queries.slice().sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()).slice(0, 3).forEach((query) => {
          const date = new Date(query.created_at);
          feed.push({
            id: `query-${query.query_id}`,
            type: "query",
            title: leadNames.get(query.client_username) || "Client query",
            detail: "Support request activity",
            time: date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            status: query.problem_status,
            date,
          });
        });

        calls.slice().sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).slice(0, 3).forEach((call) => {
          const date = new Date(call.timestamp);
          feed.push({
            id: `call-${call.log_id}`,
            type: "call",
            title: call.client_name || (call.lead_id ? leadNames.get(call.lead_id) : null) || "Client call",
            detail: "Call outcome recorded",
            time: date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            status: call.outcome,
            date,
          });
        });

        setRecentActivities(feed.sort((a, b) => b.date.getTime() - a.date.getTime()).slice(0, 7));

        if (currentUser && (isAdmin || capabilities.includes("mapping"))) {
          const mappingRequests = await db.mapping_requests.toArray();
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          const tomorrow = new Date(today);
          tomorrow.setDate(tomorrow.getDate() + 1);
          setMappedTasksCount(
            mappingRequests.filter((mapping) => {
              if (mapping.status !== "Completed" || !mapping.completed_at || mapping.mapped_by !== currentUser.user_id) return false;
              const completionDate = new Date(mapping.completed_at);
              return completionDate >= today && completionDate < tomorrow;
            }).length
          );
        }
      } catch (error) {
        console.error("Failed to load dashboard metrics", error);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, [currentUser, isAdmin, capabilities, hasOnboarding, hasSupport]);

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  }, []);

  const activityMeta = {
    lead: { icon: <TrendingUp size={15} />, tone: "text-[var(--signal)]" },
    query: { icon: <Headphones size={15} />, tone: "text-[var(--status-info)]" },
    call: { icon: <PhoneCall size={15} />, tone: "text-[var(--status-warning)]" },
  } as const;

  const stageSignals = useMemo(() => {
    const peak = Math.max(stageCounts.registration, stageCounts.installation, stageCounts.payment, 1);
    return [
      { key: "registration", label: "Registered", value: stageCounts.registration, pct: Math.round((stageCounts.registration / peak) * 100), color: "var(--brand-500)" },
      { key: "installation", label: "Installed", value: stageCounts.installation, pct: Math.round((stageCounts.installation / peak) * 100), color: "var(--accent-aqua)" },
      { key: "payment", label: "Paid", value: stageCounts.payment, pct: Math.round((stageCounts.payment / peak) * 100), color: "var(--accent-lilac)" },
    ];
  }, [stageCounts]);

  return (
    <DashboardPageTemplate
      headerTitle={`${greeting}, ${currentUser?.name?.split(" ")[0] || "team"}.`}
      headerSubtitle="Today’s pipeline, support queue, and team activity."
      headerEyebrow="Operations overview"
      headerIcon={<BarChart3 size={14} />}
      primaryAction={
        <Link href="/my-day">
          <Button variant="gradient" trailingIcon={<ArrowRight size={15} />}>Open My Day</Button>
        </Link>
      }
      headerMeta={
        <>
          <Chip variant={pendingQueries > 0 ? "warning" : "success"} size="sm" dot>
            {pendingQueries > 0 ? `${pendingQueries} support items open` : "Support queue clear"}
          </Chip>
          <Chip variant="neutral" size="sm">{activeUsersCount} active team members</Chip>
        </>
      }
      attentionQueue={
        pendingQueries > 0 ? (
          <div className="flex flex-col gap-3 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] border-l-2 border-l-[var(--status-warning)] bg-[var(--surface-primary)] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <MessageSquare size={17} className="mt-0.5 shrink-0 text-[var(--status-warning)]" aria-hidden="true" />
              <div>
                <p className="text-[13px] font-medium text-[var(--text-primary)]">Client support needs attention</p>
                <p className="mt-0.5 text-[12px] leading-5 text-[var(--text-muted)]">{pendingQueries} unresolved {pendingQueries === 1 ? "request is" : "requests are"} waiting in the service queue.</p>
              </div>
            </div>
            {hasSupport && (
              <Link href="/support"><Button variant="outline" size="sm" trailingIcon={<ArrowRight size={14} />}>Review queue</Button></Link>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-3 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] border-l-2 border-l-[var(--status-success)] bg-[var(--surface-primary)] p-4">
            <CheckCircle2 size={17} className="shrink-0 text-[var(--status-success)]" aria-hidden="true" />
            <div>
              <p className="text-[13px] font-medium text-[var(--text-primary)]">No urgent service blockers</p>
              <p className="mt-0.5 text-[12px] text-[var(--text-muted)]">The support queue has no unresolved client requests.</p>
            </div>
          </div>
        )
      }
      kpis={
        <div className="metric-grid">
          <MetricCard label="Managed leads" value={loading ? "—" : totalLeads} icon={<Users size={16} />} note="Retailer and distributor onboarding" tone="neutral" ready={!loading} />
          <MetricCard label="Conversion" value={loading ? "—" : `${conversionRate}%`} icon={<TrendingUp size={16} />} note="Leads at registration, installation, or payment" tone="success" ready={!loading} trend={conversionRate >= 50 ? "Healthy" : "Build momentum"} />
          <MetricCard label="Open queries" value={loading ? "—" : pendingQueries} icon={<MessageSquare size={16} />} note="Client requests not yet resolved" tone={pendingQueries > 0 ? "warning" : "success"} ready={!loading} />
          <MetricCard label="Active team" value={loading ? "—" : activeUsersCount} icon={<ShieldCheck size={16} />} note="Enabled users in the workspace" tone="info" ready={!loading} />
        </div>
      }
      mainContent={
        <>
          <Card className="overflow-hidden p-0">
            <CardHeader className="mb-0 border-b border-[var(--border-subtle)] px-5 py-3.5">
              <div>
                <CardTitle className="flex items-center gap-2"><Activity size={15} className="text-[var(--text-muted)]" aria-hidden="true" /> Recent activity</CardTitle>
                <p className="mt-0.5 text-[11.5px] text-[var(--text-muted)]">Latest changes across leads, calls, and support.</p>
              </div>
              <Chip variant="success" size="sm" dot>Live</Chip>
            </CardHeader>
            <CardContent>
              {recentActivities.length ? (
                <div>
                  {recentActivities.map((activity, index) => {
                    const meta = activityMeta[activity.type];
                    return (
                      <div key={activity.id} className={`activity-row flex items-center gap-3 px-5 py-3 transition-colors hover:bg-[var(--surface-hover)] ${index ? "border-t border-[var(--border-subtle)]" : ""}`}>
                        <span className={`shrink-0 ${meta.tone}`} aria-hidden="true">{meta.icon}</span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[13px] font-medium text-[var(--text-primary)]">{activity.title}</p>
                          <p className="mt-0.5 truncate text-[11.5px] text-[var(--text-muted)]">{activity.detail} · {activity.time}</p>
                        </div>
                        <Chip variant="neutral" size="sm">{activity.status}</Chip>
                        <ArrowRight size={14} className="activity-chevron shrink-0 text-[var(--text-disabled)]" aria-hidden="true" />
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-5"><EmptyState title="No recent activity" description="New calls, lead updates, and support activity will appear here." className="border-0 bg-transparent" /></div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="mb-0">
              <div>
                <CardTitle>Pipeline health</CardTitle>
                <p className="mt-0.5 text-[11.5px] text-[var(--text-muted)]">Current conversion across active leads.</p>
              </div>
              {hasOnboarding && <Link href="/onboarding" className="text-[11.5px] font-medium text-[var(--signal-strong)] hover:underline">View pipeline</Link>}
            </CardHeader>
            <div className="mt-4 grid gap-5 md:grid-cols-[1fr_210px] md:items-center">
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="gradient-text text-[32px] font-bold tabular-nums leading-none tracking-[-0.05em]">{conversionRate}%</span>
                  <span className="text-[11.5px] font-medium text-[var(--text-muted)]">Current conversion</span>
                </div>
                <div
                  className="mt-3 h-2 overflow-hidden rounded-full bg-[var(--surface-tertiary)]"
                  role="progressbar"
                  aria-label="Lead conversion"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.min(conversionRate, 100)}
                >
                  <div
                    className="h-full rounded-full [background-image:var(--gradient-signal)] shadow-[0_0_16px_-3px_var(--brand-500)] transition-[width] duration-700 ease-[var(--ease-enter)]"
                    style={{ width: `${Math.min(conversionRate, 100)}%` }}
                  />
                </div>

                <div className="mt-4 grid gap-2 sm:grid-cols-3">
                  {stageSignals.map((stage) => (
                    <div key={stage.key} className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-secondary)] px-3 py-2.5">
                      <StageMeter
                        label={stage.label}
                        value={loading ? "—" : stage.value}
                        percent={stage.pct}
                        color={stage.color}
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  <Chip variant="brand" size="sm">{totalLeads} total leads</Chip>
                  <Chip variant="neutral" size="sm">{mappedTasksCount} mapped today</Chip>
                </div>
              </div>
              <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-secondary)] p-4">
                <span aria-hidden="true" className="pointer-events-none absolute inset-x-4 top-0 h-px [background:var(--gradient-hairline)]" />
                <p className="section-kicker">Focus</p>
                <p className="mt-2 text-[13px] font-medium text-[var(--text-primary)]">{conversionRate >= 50 ? "Protect conversion quality" : "Increase stage movement"}</p>
                <p className="mt-1 text-[11.5px] leading-5 text-[var(--text-muted)]">{conversionRate >= 50 ? "Keep next actions current and clear blockers quickly." : "Prioritise contacted and interested leads with overdue follow-ups."}</p>
              </div>
            </div>
          </Card>
        </>
      }
      contextPanel={
        <>
          <Card className="p-0">
            <CardHeader className="mb-0 border-b border-[var(--border-subtle)] px-4 py-3.5">
              <div>
                <CardTitle>Quick actions</CardTitle>
                <p className="mt-0.5 text-[11.5px] text-[var(--text-muted)]">High-frequency workflows.</p>
              </div>
            </CardHeader>
            <div className="divide-y divide-[var(--border-subtle)] p-1.5">
              <Link href="/my-day" className="quick-action group flex items-center gap-2.5 rounded-[var(--radius-sm)] px-2.5 py-2.5 transition-colors hover:bg-[var(--surface-hover)]">
                <span className="quick-icon grid h-7 w-7 shrink-0 place-items-center rounded-[var(--radius-sm)] bg-[var(--brand-50)] text-[var(--brand-700)]" aria-hidden="true"><ListTodo size={15} /></span><span className="min-w-0 flex-1"><span className="block text-[12.5px] font-medium text-[var(--text-primary)]">Review My Day</span><span className="block text-[10.5px] text-[var(--text-muted)]">Tasks and field targets</span></span><ArrowRight size={14} className="quick-arrow shrink-0 text-[var(--text-disabled)]" aria-hidden="true" />
              </Link>
              <Link href="/call-logs" className="quick-action group flex items-center gap-2.5 rounded-[var(--radius-sm)] px-2.5 py-2.5 transition-colors hover:bg-[var(--surface-hover)]">
                <span className="quick-icon grid h-7 w-7 shrink-0 place-items-center rounded-[var(--radius-sm)] bg-[var(--status-warning-soft)] text-[var(--status-warning)]" aria-hidden="true"><PhoneCall size={15} /></span><span className="min-w-0 flex-1"><span className="block text-[12.5px] font-medium text-[var(--text-primary)]">Log a call</span><span className="block text-[10.5px] text-[var(--text-muted)]">Outcome and next follow-up</span></span><ArrowRight size={14} className="quick-arrow shrink-0 text-[var(--text-disabled)]" aria-hidden="true" />
              </Link>
              {hasSupport && <Link href="/mappings" className="quick-action group flex items-center gap-2.5 rounded-[var(--radius-sm)] px-2.5 py-2.5 transition-colors hover:bg-[var(--surface-hover)]"><span className="quick-icon grid h-7 w-7 shrink-0 place-items-center rounded-[var(--radius-sm)] bg-[var(--status-info-soft)] text-[var(--status-info)]" aria-hidden="true"><Link2 size={15} /></span><span className="min-w-0 flex-1"><span className="block text-[12.5px] font-medium text-[var(--text-primary)]">Create mapping</span><span className="block text-[10.5px] text-[var(--text-muted)]">Distributor and retailer link</span></span><ArrowRight size={14} className="quick-arrow shrink-0 text-[var(--text-disabled)]" aria-hidden="true" /></Link>}
              {isAdmin && <Link href="/manager/tasks" className="quick-action group flex items-center gap-2.5 rounded-[var(--radius-sm)] px-2.5 py-2.5 transition-colors hover:bg-[var(--surface-hover)]"><span className="quick-icon grid h-7 w-7 shrink-0 place-items-center rounded-[var(--radius-sm)] bg-[var(--status-pending-soft)] text-[var(--status-pending)]" aria-hidden="true"><UserPlus size={15} /></span><span className="min-w-0 flex-1"><span className="block text-[12.5px] font-medium text-[var(--text-primary)]">Allocate tasks</span><span className="block text-[10.5px] text-[var(--text-muted)]">Assign team execution</span></span><ArrowRight size={14} className="quick-arrow shrink-0 text-[var(--text-disabled)]" aria-hidden="true" /></Link>}
            </div>
          </Card>

          <Card variant="muted">
            <CardHeader className="mb-0">
              <div>
                <CardTitle>Today’s focus</CardTitle>
                <p className="mt-0.5 text-[11.5px] text-[var(--text-muted)]">Operating checklist.</p>
              </div>
            </CardHeader>
            <div className="mt-4 space-y-2.5">
              {[
                { label: "Review pending tasks", value: "My Day", done: false },
                { label: "Resolve client blockers", value: `${pendingQueries} open`, done: pendingQueries === 0 },
                { label: "Keep mapping queue current", value: `${mappedTasksCount} done`, done: mappedTasksCount > 0 },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2.5">
                  <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ${item.done ? "text-[var(--status-success)]" : "text-[var(--text-disabled)]"}`}><CheckCircle2 size={14} aria-hidden="true" /></span>
                  <span className="min-w-0 flex-1 text-[11.5px] font-medium text-[var(--text-secondary)]">{item.label}</span>
                  <span className="text-[10.5px] font-medium tabular-nums text-[var(--text-muted)]">{item.value}</span>
                </div>
              ))}
            </div>
          </Card>
        </>
      }
    />
  );
}

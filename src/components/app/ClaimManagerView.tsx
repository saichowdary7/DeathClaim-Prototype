import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Filter,
  Plus,
  ArrowUpDown,
  Clock,
  X,
  CheckCircle2,
  TrendingUp,
  Activity,
  MessageCircle,
  Mail,
  Phone,
  CircleDot,
  Send,
} from "lucide-react";
import { CLAIMS, STAGES, OFFICERS, formatINR, type Claim, type Priority, PROCESS_STEPS, COMMUNICATIONS } from "@/lib/mockData";
import { cn } from "@/lib/utils";

const priorityStyle: Record<Priority, string> = {
  HIGH: "bg-destructive/10 text-destructive",
  MEDIUM: "bg-warning/15 text-warning-foreground",
  LOW: "bg-success/10 text-success",
};

const stageGradient: Record<string, string> = {
  New: "gradient-soft",
  Assigned: "gradient-sky",
  "In Progress": "gradient-soft",
  "Pending Docs": "gradient-peach",
  Approved: "gradient-mint",
  Rejected: "gradient-rose",
};

export function ClaimManagerView() {
  const [selected, setSelected] = useState<Claim | null>(null);

  return (
    <>
      <div className="flex items-end justify-between flex-wrap gap-3 mb-5">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Claim Manager</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Assign claims, monitor SLAs and pipeline — 128 active
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="h-9 px-3 rounded-xl border border-border bg-card hover:bg-muted text-sm flex items-center gap-2">
            <Filter className="size-4" /> Filter
          </button>
          <button className="h-9 px-4 rounded-xl gradient-primary text-primary-foreground text-sm font-medium shadow-soft hover:shadow-glow transition flex items-center gap-2">
            <Plus className="size-4" /> New claim
          </button>
        </div>
      </div>

      {/* Top: assignment table */}
      <section className="rounded-2xl bg-card border border-border shadow-soft overflow-hidden">
        <div className="px-5 py-4 flex items-center justify-between border-b border-border">
          <div>
            <h2 className="text-sm font-semibold">Active claims & officer assignment</h2>
            <p className="text-xs text-muted-foreground mt-0.5">Click a row to see processing details</p>
          </div>
          <div className="text-xs text-muted-foreground flex items-center gap-1.5">
            <ArrowUpDown className="size-3.5" /> Sorted by SLA
          </div>
        </div>
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-muted-foreground text-xs uppercase tracking-wider">
              <tr>
                <Th>Claim</Th>
                <Th>Claimant</Th>
                <Th>Product</Th>
                <Th className="text-right">Sum assured</Th>
                <Th>Stage</Th>
                <Th>Priority</Th>
                <Th>Intake Officer</Th>
                <Th>SLA</Th>
              </tr>
            </thead>
            <tbody>
              {CLAIMS.map((c) => (
                <tr
                  key={c.id}
                  onClick={() => setSelected(c)}
                  className="border-t border-border hover:bg-muted/40 cursor-pointer transition"
                >
                  <Td>
                    <div className="font-mono text-xs text-muted-foreground">{c.id}</div>
                    <div className="text-xs">{c.policyNo}</div>
                  </Td>
                  <Td>
                    <div className="font-medium">{c.claimant}</div>
                    <div className="text-xs text-muted-foreground">for {c.deceased}</div>
                  </Td>
                  <Td><span className="text-xs">{c.product}</span></Td>
                  <Td className="text-right font-medium">{formatINR(c.sumAssured)}</Td>
                  <Td>
                    <span className={`text-[10px] px-2 py-1 rounded-full font-medium ${stageGradient[c.stage]} text-foreground/80`}>
                      {c.stage}
                    </span>
                  </Td>
                  <Td>
                    <span className={`text-[10px] px-2 py-1 rounded-full font-semibold ${priorityStyle[c.priority]}`}>
                      {c.priority}
                    </span>
                  </Td>
                  <Td>
                    {c.officer ? (
                      <div className="flex items-center gap-2">
                        <div className="size-6 rounded-full gradient-sky text-foreground/70 grid place-items-center text-[10px] font-semibold">
                          {c.officer.split(" ").map((p) => p[0]).join("")}
                        </div>
                        <span className="text-xs">{c.officer}</span>
                      </div>
                    ) : (
                      <button
                        onClick={(e) => e.stopPropagation()}
                        className="text-xs px-2 py-1 rounded-md border border-dashed border-border hover:border-ring/50 text-muted-foreground"
                      >
                        + Assign
                      </button>
                    )}
                  </Td>
                  <Td>
                    <SlaBadge hours={c.slaHours} stage={c.stage} />
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Officer stats */}
      <section className="mt-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
        {OFFICERS.map((o) => (
          <div key={o.id} className="rounded-2xl bg-card border border-border shadow-soft p-4">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-xl gradient-sky grid place-items-center text-xs font-semibold text-foreground/70">
                {o.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{o.name}</div>
                <div className="text-[11px] text-muted-foreground">Intake Officer</div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-4 text-center">
              <Stat k={o.active} v="Active" />
              <Stat k={o.resolvedToday} v="Today" />
              <Stat k={`${o.avgTatHours}h`} v="Avg TAT" />
            </div>
            <div className="mt-3">
              <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                <span>Workload</span>
                <span>{o.load}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-muted mt-1 overflow-hidden">
                <div
                  className={cn(
                    "h-full rounded-full",
                    o.load > 70 ? "bg-destructive" : o.load > 50 ? "bg-warning" : "bg-success"
                  )}
                  style={{ width: `${o.load}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Kanban */}
      <section className="mt-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold">Pipeline view</h2>
          <span className="text-xs text-muted-foreground">Drag claims across stages</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
          {STAGES.map((s) => {
            const items = CLAIMS.filter((c) => c.stage === s);
            return (
              <div key={s} className="rounded-2xl bg-muted/40 border border-border p-3 min-h-[200px]">
                <div className={`rounded-xl px-3 py-2 mb-3 flex items-center justify-between ${stageGradient[s]}`}>
                  <span className="text-xs font-semibold">{s}</span>
                  <span className="text-[10px] font-mono bg-card/60 rounded-full px-2 py-0.5">
                    {items.length}
                  </span>
                </div>
                <div className="space-y-2">
                  {items.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setSelected(c)}
                      className="w-full text-left rounded-xl bg-card border border-border p-3 hover:border-ring/40 hover:shadow-soft transition group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] text-muted-foreground">{c.id}</span>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-semibold ${priorityStyle[c.priority]}`}>
                          {c.priority}
                        </span>
                      </div>
                      <div className="text-sm font-medium mt-1.5">{c.claimant}</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">{c.policyNo}</div>
                      <div className="text-xs font-semibold text-gradient mt-2">{formatINR(c.sumAssured)}</div>
                      <div className="mt-3 pt-2 border-t border-border flex items-center justify-between text-[10px] text-muted-foreground">
                        <SlaBadge hours={c.slaHours} stage={c.stage} mini />
                        {c.officer && (
                          <span className="flex items-center gap-1">
                            <span className="size-1.5 rounded-full bg-success" />
                            {c.officer.split(" ")[0]}
                          </span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <AnimatePresence>
        {selected && <ClaimDetailDrawer claim={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </>
  );
}

function Th({ children, className }: { children: React.ReactNode; className?: string }) {
  return <th className={cn("text-left font-medium px-4 py-3", className)}>{children}</th>;
}
function Td({ children, className }: { children: React.ReactNode; className?: string }) {
  return <td className={cn("px-4 py-3 align-middle", className)}>{children}</td>;
}

function Stat({ k, v }: { k: number | string; v: string }) {
  return (
    <div className="rounded-lg bg-muted/60 py-2">
      <div className="text-sm font-semibold">{k}</div>
      <div className="text-[10px] text-muted-foreground">{v}</div>
    </div>
  );
}

function SlaBadge({ hours, stage, mini }: { hours: number; stage: string; mini?: boolean }) {
  if (stage === "Approved" || stage === "Rejected") {
    return (
      <span className={cn("inline-flex items-center gap-1 text-muted-foreground", mini ? "text-[10px]" : "text-xs")}>
        <CheckCircle2 className="size-3" /> Closed
      </span>
    );
  }
  const breach = hours <= 2;
  const warn = hours <= 8;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full font-medium",
        mini ? "text-[10px]" : "text-xs px-2 py-0.5",
        breach ? "text-destructive" : warn ? "text-warning-foreground" : "text-muted-foreground"
      )}
    >
      <Clock className="size-3" />
      {hours < 24 ? `${hours}h left` : `${Math.round(hours / 24)}d left`}
    </span>
  );
}

/* -------- Drawer -------- */

function ClaimDetailDrawer({ claim, onClose }: { claim: Claim; onClose: () => void }) {
  const [tab, setTab] = useState<"process" | "comms" | "officer">("process");
  const officer = useMemo(
    () => OFFICERS.find((o) => o.name === claim.officer) ?? OFFICERS[0],
    [claim]
  );

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40"
      />
      <motion.aside
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 32, stiffness: 320 }}
        className="fixed right-0 top-0 h-full w-full sm:w-[640px] bg-background z-50 border-l border-border flex flex-col"
      >
        <header className="px-6 py-5 border-b border-border flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="font-mono">{claim.id}</span>
              <span>·</span>
              <span>{claim.policyNo}</span>
            </div>
            <h2 className="text-xl font-semibold tracking-tight mt-1">{claim.claimant}</h2>
            <div className="text-xs text-muted-foreground mt-0.5">
              Death claim for {claim.deceased} · {claim.cause} · {claim.city}
            </div>
            <div className="mt-3 flex items-center gap-2 flex-wrap">
              <span className={`text-[10px] px-2 py-1 rounded-full font-medium ${stageGradient[claim.stage]}`}>{claim.stage}</span>
              <span className={`text-[10px] px-2 py-1 rounded-full font-semibold ${priorityStyle[claim.priority]}`}>{claim.priority}</span>
              <span className="text-[10px] px-2 py-1 rounded-full bg-muted">{formatINR(claim.sumAssured)}</span>
              <SlaBadge hours={claim.slaHours} stage={claim.stage} />
            </div>
          </div>
          <button onClick={onClose} className="size-9 rounded-xl hover:bg-muted grid place-items-center">
            <X className="size-4" />
          </button>
        </header>

        <nav className="px-6 pt-3 border-b border-border flex gap-1">
          {[
            { k: "process" as const, label: "Processing", icon: Activity },
            { k: "comms" as const, label: "Communication", icon: MessageCircle },
            { k: "officer" as const, label: "Officer stats", icon: TrendingUp },
          ].map((t) => (
            <button
              key={t.k}
              onClick={() => setTab(t.k)}
              className={cn(
                "px-3 py-2 text-sm rounded-t-lg flex items-center gap-2 border-b-2 -mb-px transition",
                tab === t.k
                  ? "border-primary text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              <t.icon className="size-4" /> {t.label}
            </button>
          ))}
        </nav>

        <div className="flex-1 overflow-y-auto scrollbar-thin px-6 py-5">
          {tab === "process" && <ProcessTab claim={claim} />}
          {tab === "comms" && <CommsTab />}
          {tab === "officer" && <OfficerTab officer={officer} />}
        </div>

        <footer className="border-t border-border p-4 flex items-center justify-between gap-3">
          <button className="h-9 px-4 rounded-xl border border-border hover:bg-muted text-sm">
            Reassign
          </button>
          <div className="flex items-center gap-2">
            <button className="h-9 px-4 rounded-xl bg-destructive/10 text-destructive hover:bg-destructive/20 text-sm font-medium">
              Reject
            </button>
            <button className="h-9 px-4 rounded-xl gradient-primary text-primary-foreground text-sm font-medium shadow-soft">
              Approve
            </button>
          </div>
        </footer>
      </motion.aside>
    </>
  );
}

function ProcessTab({ claim }: { claim: Claim }) {
  const completed = PROCESS_STEPS.filter((s) => s.done).length;
  const pct = Math.round((completed / PROCESS_STEPS.length) * 100);
  return (
    <div className="space-y-6">
      <div className="rounded-2xl gradient-soft p-5">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-foreground/60 uppercase tracking-wider">Progress</div>
            <div className="text-2xl font-semibold mt-1">
              {completed} / {PROCESS_STEPS.length} stages complete
            </div>
          </div>
          <div className="text-3xl font-semibold text-gradient">{pct}%</div>
        </div>
        <div className="h-2 rounded-full bg-card/60 overflow-hidden mt-4">
          <motion.div className="h-full gradient-primary" initial={{ width: 0 }} animate={{ width: `${pct}%` }} />
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold mb-3">How it's being processed</h4>
        <ol className="relative pl-6 space-y-4">
          <span className="absolute left-2 top-1 bottom-1 w-px bg-border" />
          {PROCESS_STEPS.map((s) => (
            <li key={s.key} className="relative">
              <span
                className={cn(
                  "absolute -left-[18px] top-1 size-3 rounded-full ring-4",
                  s.done
                    ? "bg-success ring-success/15"
                    : s.current
                    ? "bg-primary ring-primary/20 animate-pulse-dot"
                    : "bg-muted ring-muted/40"
                )}
              />
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium">{s.label}</div>
                {s.done && <span className="text-[10px] text-success">Completed</span>}
                {s.current && <span className="text-[10px] text-primary font-medium">In progress</span>}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">
                {s.done
                  ? "Verified by AI + officer review"
                  : s.current
                  ? `Field agent dispatched in ${claim.city}`
                  : "Waiting for previous step"}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function CommsTab() {
  const [draft, setDraft] = useState("");
  const iconFor = {
    call: Phone,
    email: Mail,
    whatsapp: MessageCircle,
    system: CircleDot,
  };
  const tint = {
    call: "bg-info/10 text-info",
    email: "bg-primary/10 text-primary",
    whatsapp: "bg-success/10 text-success",
    system: "bg-muted text-muted-foreground",
  };
  return (
    <div className="space-y-5">
      <div className="text-xs text-muted-foreground">
        Unified timeline across call, email, WhatsApp and system events — claim intimation flow
        between Call Agent → Claim Manager → Intake Officer.
      </div>
      <ol className="relative pl-6 space-y-4">
        <span className="absolute left-2 top-1 bottom-1 w-px bg-border" />
        {COMMUNICATIONS.map((c, i) => {
          const Icon = iconFor[c.type];
          return (
            <li key={i} className="relative">
              <span className={cn("absolute -left-[22px] top-0 size-7 rounded-full grid place-items-center", tint[c.type])}>
                <Icon className="size-3.5" />
              </span>
              <div className="rounded-xl bg-card border border-border p-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium">{c.who}</span>
                  <span className="text-muted-foreground">{c.at}</span>
                </div>
                <div className="text-xs text-foreground/80 mt-1 leading-relaxed">{c.text}</div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="rounded-2xl border border-border bg-card p-3">
        <div className="text-[11px] text-muted-foreground mb-2">Send message to claimant</div>
        <div className="flex items-center gap-2">
          <select className="text-xs bg-muted rounded-lg px-2 py-2 border border-input">
            <option>Email</option>
            <option>WhatsApp</option>
            <option>SMS</option>
          </select>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Type a message…"
            className="flex-1 h-9 px-3 rounded-lg bg-muted border border-input text-sm focus:outline-none focus:ring-2 focus:ring-ring/30"
          />
          <button className="h-9 px-3 rounded-lg gradient-primary text-primary-foreground text-sm flex items-center gap-1.5">
            <Send className="size-3.5" /> Send
          </button>
        </div>
      </div>
    </div>
  );
}

function OfficerTab({ officer }: { officer: (typeof OFFICERS)[number] }) {
  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-card border border-border p-5 flex items-center gap-4">
        <div className="size-14 rounded-2xl gradient-sky grid place-items-center text-sm font-semibold text-foreground/70">
          {officer.avatar}
        </div>
        <div className="flex-1">
          <div className="font-semibold">{officer.name}</div>
          <div className="text-xs text-muted-foreground">Intake Officer · {officer.id}</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <BigStat k={officer.active} v="Active claims" />
        <BigStat k={officer.resolvedToday} v="Resolved today" />
        <BigStat k={`${officer.avgTatHours}h`} v="Avg TAT" />
      </div>

      <div className="rounded-2xl bg-card border border-border p-5">
        <div className="flex items-center justify-between text-sm font-medium mb-3">
          <span>Workload</span>
          <span className={cn("text-xs", officer.load > 70 ? "text-destructive" : "text-muted-foreground")}>
            {officer.load}% capacity
          </span>
        </div>
        <div className="h-2 rounded-full bg-muted overflow-hidden">
          <div
            className={cn(
              "h-full rounded-full",
              officer.load > 70 ? "bg-destructive" : officer.load > 50 ? "bg-warning" : "bg-success"
            )}
            style={{ width: `${officer.load}%` }}
          />
        </div>
        <div className="grid grid-cols-7 gap-1 mt-5">
          {[3, 5, 4, 7, 6, 8, 5].map((v, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <div className="w-full h-16 rounded-md bg-muted relative overflow-hidden">
                <div
                  className="absolute bottom-0 left-0 right-0 gradient-primary rounded-md"
                  style={{ height: `${v * 10}%` }}
                />
              </div>
              <span className="text-[10px] text-muted-foreground">{["M","T","W","T","F","S","S"][i]}</span>
            </div>
          ))}
        </div>
        <div className="text-[11px] text-muted-foreground mt-3">Claims processed this week</div>
      </div>
    </div>
  );
}

function BigStat({ k, v }: { k: number | string; v: string }) {
  return (
    <div className="rounded-2xl bg-card border border-border p-4">
      <div className="text-2xl font-semibold text-gradient">{k}</div>
      <div className="text-xs text-muted-foreground mt-1">{v}</div>
    </div>
  );
}

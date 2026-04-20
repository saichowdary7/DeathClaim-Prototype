import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  FileText,
  CheckCircle2,
  Clock,
  AlertCircle,
  Sparkles,
  MessageCircle,
  Mail,
  Phone,
  CircleDot,
  ListChecks,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";
import { ACTIVITY, COMMUNICATIONS, formatINR } from "@/lib/mockData";
import { cn } from "@/lib/utils";

type Tab = "overview" | "documents" | "comms" | "ai" | "logs";

const tabs: { k: Tab; label: string; icon: typeof Upload }[] = [
  { k: "overview", label: "Overview", icon: ListChecks },
  { k: "documents", label: "Documents", icon: Upload },
  { k: "comms", label: "Communication", icon: MessageCircle },
  { k: "ai", label: "AI Recommendations", icon: Sparkles },
  { k: "logs", label: "Activity Logs", icon: TrendingUp },
];

export function IntakeOfficerView() {
  const [tab, setTab] = useState<Tab>("overview");

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Intake Officer · Workspace</h1>
          <p className="text-sm text-muted-foreground mt-1">
            C-1042 · Anita Sharma — Death claim for Ramesh Sharma
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] px-2 py-1 rounded-full gradient-soft font-medium">Assigned</span>
          <span className="text-[10px] px-2 py-1 rounded-full bg-destructive/10 text-destructive font-semibold">HIGH</span>
          <span className="text-[10px] px-2 py-1 rounded-full bg-muted">{formatINR(2500000)}</span>
        </div>
      </div>

      <div className="rounded-2xl bg-card border border-border shadow-soft overflow-hidden">
        <nav className="flex gap-1 px-3 pt-3 border-b border-border overflow-x-auto scrollbar-thin">
          {tabs.map((t) => (
            <button
              key={t.k}
              onClick={() => setTab(t.k)}
              className={cn(
                "px-4 py-2.5 text-sm rounded-t-lg flex items-center gap-2 border-b-2 -mb-px whitespace-nowrap transition",
                tab === t.k
                  ? "border-primary text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              <t.icon className="size-4" /> {t.label}
            </button>
          ))}
        </nav>
        <div className="p-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              {tab === "overview" && <Overview />}
              {tab === "documents" && <Documents />}
              {tab === "comms" && <Comms />}
              {tab === "ai" && <AiRecs />}
              {tab === "logs" && <Logs />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function Overview() {
  return (
    <div className="grid md:grid-cols-3 gap-4">
      {[
        { k: "Deceased", v: "Ramesh Sharma", sub: "DOB 12 Mar 1958 · DOD 14 Apr 2025" },
        { k: "Claimant", v: "Anita Sharma (Daughter)", sub: "+91 98xxxx2210" },
        { k: "Policy", v: "Term Plus 20", sub: "SL-2021-118822 · Active" },
      ].map((c) => (
        <div key={c.k} className="rounded-2xl border border-border p-4 bg-card">
          <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{c.k}</div>
          <div className="font-semibold mt-1">{c.v}</div>
          <div className="text-xs text-muted-foreground mt-0.5">{c.sub}</div>
        </div>
      ))}
      <div className="md:col-span-3 rounded-2xl gradient-mint p-5 flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold flex items-center gap-2">
            <ShieldCheck className="size-4" /> All initial checks passed
          </div>
          <div className="text-xs text-foreground/70 mt-1">
            Awaiting field investigation report — expected within 48h
          </div>
        </div>
        <button className="h-9 px-4 rounded-xl bg-card text-sm font-medium border border-border">
          Mark step complete
        </button>
      </div>
    </div>
  );
}

function Documents() {
  const docs = [
    { name: "Death Certificate.pdf", size: "1.2 MB", status: "verified" as const },
    { name: "Hospital Records.pdf", size: "3.4 MB", status: "verified" as const },
    { name: "PAN Card.jpg", size: "320 KB", status: "verified" as const },
    { name: "Bank passbook.jpg", size: "—", status: "pending" as const },
    { name: "FIR (if accidental).pdf", size: "—", status: "missing" as const },
  ];
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border-2 border-dashed border-border p-8 text-center bg-muted/30 hover:bg-muted/50 transition cursor-pointer">
        <div className="size-12 mx-auto rounded-2xl gradient-soft grid place-items-center">
          <Upload className="size-5 text-foreground/70" />
        </div>
        <div className="mt-3 text-sm font-medium">Drop files here or click to upload</div>
        <div className="text-xs text-muted-foreground mt-1">PDF, JPG, PNG up to 10 MB</div>
      </div>
      <div className="space-y-2">
        {docs.map((d) => (
          <div key={d.name} className="flex items-center gap-3 rounded-xl border border-border p-3 bg-card">
            <div className="size-10 rounded-xl bg-muted grid place-items-center">
              <FileText className="size-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">{d.name}</div>
              <div className="text-xs text-muted-foreground">{d.size}</div>
            </div>
            <DocStatus s={d.status} />
          </div>
        ))}
      </div>
    </div>
  );
}

function DocStatus({ s }: { s: "verified" | "pending" | "missing" }) {
  if (s === "verified")
    return (
      <span className="text-[10px] px-2 py-1 rounded-full bg-success/10 text-success flex items-center gap-1">
        <CheckCircle2 className="size-3" /> Verified
      </span>
    );
  if (s === "pending")
    return (
      <span className="text-[10px] px-2 py-1 rounded-full bg-warning/15 text-warning-foreground flex items-center gap-1">
        <Clock className="size-3" /> Pending
      </span>
    );
  return (
    <span className="text-[10px] px-2 py-1 rounded-full bg-destructive/10 text-destructive flex items-center gap-1">
      <AlertCircle className="size-3" /> Missing
    </span>
  );
}

function Comms() {
  const iconFor = { call: Phone, email: Mail, whatsapp: MessageCircle, system: CircleDot };
  const tint = {
    call: "bg-info/10 text-info",
    email: "bg-primary/10 text-primary",
    whatsapp: "bg-success/10 text-success",
    system: "bg-muted text-muted-foreground",
  };
  return (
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
              <div className="text-xs text-foreground/80 mt-1">{c.text}</div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function AiRecs() {
  const recs = [
    { title: "Dispatch field investigator", reason: "High sum assured + early intimation pattern", confidence: 92 },
    { title: "Request hospital ICD-10 records", reason: "Cardiac cause needs corroboration", confidence: 88 },
    { title: "Cross-verify nominee bank account", reason: "Penny-drop check pending", confidence: 95 },
  ];
  return (
    <div className="space-y-3">
      {recs.map((r) => (
        <div key={r.title} className="rounded-2xl border border-border bg-card p-4 flex items-start gap-3">
          <div className="size-10 rounded-xl gradient-soft grid place-items-center shrink-0">
            <Sparkles className="size-4 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <div className="font-medium text-sm">{r.title}</div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-muted">
                {r.confidence}% confidence
              </span>
            </div>
            <div className="text-xs text-muted-foreground mt-1">{r.reason}</div>
            <div className="mt-3 flex items-center gap-2">
              <button className="h-7 px-3 rounded-lg gradient-primary text-primary-foreground text-xs font-medium">
                Apply
              </button>
              <button className="h-7 px-3 rounded-lg border border-border text-xs hover:bg-muted">
                Dismiss
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function Logs() {
  return (
    <ol className="relative pl-6 space-y-4">
      <span className="absolute left-2 top-1 bottom-1 w-px bg-border" />
      {ACTIVITY.map((a, i) => (
        <li key={i} className="relative">
          <span className="absolute -left-[18px] top-1.5 size-3 rounded-full bg-primary ring-4 ring-primary/15" />
          <div className="flex items-center justify-between">
            <div className="text-sm">
              <span className="font-medium">{a.actor}</span>{" "}
              <span className="text-muted-foreground">{a.action}</span>
            </div>
            <span className="text-[10px] text-muted-foreground">{a.at}</span>
          </div>
          <div className="text-[10px] mt-0.5">
            <span className="px-1.5 py-0.5 rounded bg-muted text-muted-foreground">{a.tag}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}

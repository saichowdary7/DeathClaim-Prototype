import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  PhoneOff,
  Mic,
  Volume2,
  Sparkles,
  FileCheck2,
  ShieldCheck,
  Mail,
  UserPlus,
  CheckCircle2,
  Loader2,
  Clock,
  AlertTriangle,
  MessageCircle,
  Send,
  ShieldAlert,
  FileSearch,
  Workflow,
  X,
  Phone as PhoneIcon,
  History,
} from "lucide-react";
import { formatINR, COMMUNICATIONS } from "@/lib/mockData";
import { cn } from "@/lib/utils";
import { SessionData } from "@/lib/sessionData";

const iconMap = { FileCheck2, ShieldCheck, Mail, UserPlus };

type Stage = "intake" | "fetching" | "creating" | "agents";
type AgentKey = "fraud" | "coverage" | "docs" | "workflow";
type AgentStatus = "queued" | "running" | "done";

const AGENT_DEFS: {
  key: AgentKey;
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  tone: string;
}[] = [
  { key: "fraud", title: "Fraud Detection Agent", desc: "Cross-checks claim patterns, KYC & social signals", icon: ShieldAlert, tone: "from-rose-50 to-rose-100/60" },
  { key: "coverage", title: "Coverage Validation Agent", desc: "Validates policy clauses, exclusions & sum assured", icon: ShieldCheck, tone: "from-emerald-50 to-emerald-100/60" },
  { key: "docs", title: "Document Recommendation Agent", desc: "Suggests required documents based on cause & geography", icon: FileSearch, tone: "from-sky-50 to-sky-100/60" },
  { key: "workflow", title: "Workflow Orchestration Agent", desc: "Routes claim to best-fit Intake Officer & sets SLA", icon: Workflow, tone: "from-violet-50 to-violet-100/60" },
];
export function LiveCallView({ session }: { session: SessionData }) {
  const [visibleMsgs, setVisibleMsgs] = useState(session.transcript.length);
  const [aiFill, setAiFill] = useState(session.aiFill);
  const [typing, setTyping] = useState(false);

  const [stage, setStage] = useState<Stage>("intake");
  const [claimId, setClaimId] = useState<string>("C-1042");
  const [agents, setAgents] = useState<Record<AgentKey, AgentStatus>>({
    fraud: "queued",
    coverage: "queued",
    docs: "queued",
    workflow: "queued",
  });

  const [composer, setComposer] = useState<null | "whatsapp" | "email">(null);
  const [callTab, setCallTab] = useState<"transcript" | "history" | "copilot" | "mail" | "whatsapp">("transcript");
  const [selectedEmail, setSelectedEmail] = useState<any | null>(null);
  const [procStep, setProcStep] = useState<1 | 2 | 3 | 4>(1); 
  const [selectedPolicyId, setSelectedPolicyId] = useState<string | null>(null);
  const [confirmRole, setConfirmRole] = useState<"intimater" | "claimant" | null>(null);

  // Sync state when session changes
  useEffect(() => {
    setVisibleMsgs(session.transcript.length);
    setAiFill(session.aiFill);
    setProcStep(1);
    setStage("intake");
    setSelectedPolicyId(null);
  }, [session.id]);

  useEffect(() => {
    const t = setInterval(() => {
      setVisibleMsgs((v) => {
        if (v >= session.transcript.length) return v;
        setTyping(true);
        setTimeout(() => setTyping(false), 600);
        return v + 1;
      });
      setAiFill((p) => Math.min(92, p + 7));
    }, 2400);
    return () => clearInterval(t);
  }, [session.id]);

  const startFreshCall = () => {
    setProcStep(1);
    setStage("intake");
    setSelectedPolicyId(null);
    setConfirmRole(null);
    setAiFill(34);
    setClaimId("C-" + Math.floor(1100 + Math.random() * 800));
    setVisibleMsgs(3);
    setAgents({
      fraud: "queued",
      coverage: "queued",
      docs: "queued",
      workflow: "queued",
    });
  };

  const handleSubmit = () => {
    if (procStep === 1) {
      setStage("fetching");
      setTimeout(() => {
        setProcStep(2);
        setStage("intake");
      }, 1000);
      return;
    }

    if (procStep === 2) {
      if (!selectedPolicyId) return;
      setProcStep(3);
      return;
    }

    if (procStep === 3) {
      setStage("creating");
      setTimeout(() => {
        setStage("agents");
        setProcStep(4);
        // sequence agents
        const order: AgentKey[] = ["fraud", "coverage", "docs", "workflow"];
        order.forEach((k, i) => {
          setTimeout(() => setAgents((a) => ({ ...a, [k]: "running" })), 400 + i * 1200);
          setTimeout(() => setAgents((a) => ({ ...a, [k]: "done" })), 400 + i * 1200 + 1600);
        });
      }, 900);
      return;
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 xl:grid-cols-[360px_minmax(0,1fr)_380px] gap-5">
        {/* LEFT: transcript + actions */}
        <div className="space-y-5 min-w-0">
          <Card>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-2xl gradient-mint grid place-items-center">
                  <Phone className="size-4.5 text-foreground/70" />
                </div>
                <div>
                  <div className="text-sm font-semibold flex items-center gap-2">
                    Live with {session.name}
                    <span className="size-2 rounded-full bg-success animate-pulse-dot" />
                  </div>
                  <div className="text-xs text-muted-foreground">{session.phone} · 04:32</div>
                </div>
              </div>
              <button className="size-9 rounded-xl bg-destructive/10 text-destructive grid place-items-center hover:bg-destructive/20">
                <PhoneOff className="size-4" />
              </button>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <button className="size-9 rounded-xl bg-muted grid place-items-center hover:bg-accent transition">
                <Mic className="size-4" />
              </button>
              <button className="size-9 rounded-xl bg-muted grid place-items-center hover:bg-accent transition">
                <Volume2 className="size-4" />
              </button>
              <div className="flex-1 h-9 rounded-xl bg-muted grid place-items-center text-[11px] text-muted-foreground">
                Recording · auto-transcribing
              </div>
            </div>
          </Card>

          <Card className="flex flex-col gap-0 p-0 overflow-hidden min-h-[500px]">
            <div className="flex border-b border-border bg-muted/20">
              {[
                { id: "transcript", icon: MessageCircle, label: "Transcript" },
                { id: "history", icon: History, label: "History" },
                { id: "copilot", icon: Sparkles, label: "Copilot" },
                { id: "mail", icon: Mail, label: "Mail" },
                { id: "whatsapp", icon: PhoneIcon, label: "WhatsApp" },
              ].map((t) => (
                <button
                  key={t.id}
                  title={t.label}
                  onClick={() => setCallTab(t.id as any)}
                  className={cn(
                    "flex-1 py-3 grid place-items-center transition-colors border-b-2",
                    callTab === t.id ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                  )}
                >
                  <t.icon className={cn("size-5", callTab === t.id && "animate-in zoom-in duration-300")} />
                </button>
              ))}
            </div>
            
            <div className="p-4 flex-1 relative">
              {callTab === "transcript" && (
                <div className="space-y-2.5 max-h-[350px] overflow-y-auto scrollbar-thin pr-1">
                  <AnimatePresence initial={false}>
                    {session.transcript.slice(0, visibleMsgs).map((m, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={cn("flex gap-2", m.who === "agent" ? "justify-end" : "justify-start")}
                      >
                        <div
                          className={cn(
                            "max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed shadow-soft",
                            m.who === "agent"
                              ? "gradient-primary text-primary-foreground rounded-br-md"
                              : "bg-muted text-foreground rounded-bl-md",
                          )}
                        >
                          <div className="text-[10px] opacity-70 mb-0.5 font-medium">
                            {m.who === "agent" ? "Agent · Priya" : `Caller · ${session.name.split(' ')[0]}`}
                          </div>
                          {m.t}
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}

              {callTab === "history" && (
                <div className="space-y-3 max-h-[350px] overflow-y-auto scrollbar-thin pr-1">
                  {COMMUNICATIONS.filter(c => c.type === "call").map((c, i) => (
                    <div key={i} className="p-3 rounded-xl bg-muted/40 border border-border/50">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-semibold text-primary uppercase">{c.who}</span>
                        <span className="text-[10px] text-muted-foreground">{c.at}</span>
                      </div>
                      <div className="text-xs text-foreground/80">{c.text}</div>
                    </div>
                  ))}
                </div>
              )}

              {callTab === "copilot" && (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-100">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="size-4 text-indigo-600" />
                      <span className="text-xs font-bold text-indigo-900 uppercase">Live AI Insights</span>
                    </div>
                    <ul className="space-y-2">
                      <li className="text-[11px] text-indigo-800 flex gap-2">
                        <div className="size-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                        Caller sounds stressed; sentiment is anxious but cooperative.
                      </li>
                      <li className="text-[11px] text-indigo-800 flex gap-2">
                        <div className="size-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                        Proposed next step: Ask for hospital discharge summary.
                      </li>
                    </ul>
                  </div>
                </div>
              )}

              {callTab === "mail" && (
                <div className="space-y-2">
                  {[
                    { id: 1, from: "Anita Sharma", sub: "Death Certificate Attached", date: "2h ago", body: "Dear Priya, Please find the death certificate of my father Ramesh Sharma. Policy SL-2021-118822." },
                    { id: 2, from: "Hospital Desk", sub: "Discharge Summary — Ramesh Sharma", date: "4h ago", body: "Discharge summary for Ramesh Sharma attached. Cause: Cardiac Arrest." },
                  ].map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setSelectedEmail(m)}
                      className="w-full text-left p-3 rounded-xl border border-border hover:bg-muted/50 transition-colors bg-card"
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-bold">{m.from}</span>
                        <span className="text-[10px] text-muted-foreground">{m.date}</span>
                      </div>
                      <div className="text-[11px] font-medium truncate mb-0.5">{m.sub}</div>
                      <div className="text-[10px] text-muted-foreground line-clamp-1">{m.body}</div>
                    </button>
                  ))}
                </div>
              )}

              {callTab === "whatsapp" && (
                <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                  <MessageCircle className="size-8 opacity-20 mb-3" />
                  <p className="text-xs">No active WhatsApp chats</p>
                </div>
              )}

              {/* Email Detail Popup */}
              <AnimatePresence>
                {selectedEmail && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute inset-2 z-10 bg-card border border-border shadow-2xl rounded-2xl flex flex-col p-4"
                  >
                    <div className="flex items-center justify-between mb-4 pb-3 border-b border-border">
                      <div className="flex items-center gap-2">
                        <div className="size-8 rounded-lg bg-sky-100 text-sky-600 grid place-items-center">
                          <Mail className="size-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold">{selectedEmail.from}</div>
                          <div className="text-[10px] text-muted-foreground">{selectedEmail.sub}</div>
                        </div>
                      </div>
                      <button onClick={() => setSelectedEmail(null)} className="size-8 rounded-lg hover:bg-muted grid place-items-center">
                        <X className="size-4" />
                      </button>
                    </div>
                    <div className="flex-1 text-[11px] leading-relaxed text-foreground/80 overflow-y-auto">
                      {selectedEmail.body}
                      <div className="mt-4 p-3 rounded-xl bg-muted/30 border border-dashed border-border italic text-[10px]">
                        Attachment: Death_Cert_Ramesh_Sharma.pdf (1.2MB)
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-border flex gap-2">
                      <button 
                        onClick={() => {
                          setAiFill(100);
                          setSelectedEmail(null);
                        }}
                        className="flex-1 h-9 rounded-xl gradient-primary text-primary-foreground text-xs font-bold shadow-soft flex items-center justify-center gap-2"
                      >
                        <Sparkles className="size-3.5" /> Auto-fill Form
                      </button>
                      <button className="flex-1 h-9 rounded-xl border border-border text-xs font-medium hover:bg-muted">
                        Reply
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="p-4 border-t border-border bg-muted/10">
              <div className="flex items-center gap-2 rounded-xl border border-input p-1.5 bg-background">
                <input
                  placeholder="Add a note…"
                  className="flex-1 bg-transparent px-2 text-xs focus:outline-none"
                />
                <button className="size-7 rounded-lg gradient-primary text-primary-foreground grid place-items-center">
                  <Send className="size-3.5" />
                </button>
              </div>
            </div>
          </Card>


        </div>

        {/* CENTER: intake form */}
        <Card className="min-w-0">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">
                Death Intimation Form
              </div>
              <h2 className="text-xl font-semibold tracking-tight mt-1">
                {claimId} · {stage === "intake" ? "New claim" : stage === "agents" ? "Claim created" : "Processing…"}
              </h2>
            </div>
            <div className="flex-1 min-w-[200px] max-w-md">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-muted-foreground">AI auto-fill</span>
                <span className="font-medium text-gradient">{aiFill}%</span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <motion.div
                  className="h-full gradient-primary rounded-full relative"
                  animate={{ width: `${aiFill}%` }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="absolute inset-0 animate-shimmer" />
                </motion.div>
              </div>
            </div>
          </div>

          <div className="mt-6">
            {procStep === 1 && (
              <div className="grid sm:grid-cols-2 gap-x-5 gap-y-4">
                <Section title="Deceased details">
                  <Field label="Full name" value={session.form.deceasedName} filled />
                  <Field label="Date of birth" value={session.form.dob} filled />
                  <Field label="Date of death" value={session.form.dod} filled />
                  <Field label="Cause of death" value={session.form.cause} filled />
                  <Field label="Place of death" value={session.form.place} filled />
                  <Field label="Death cert no." value="—" />
                </Section>
                <Section title="Claimant details">
                  <Field label="Name" value={session.form.claimantName} filled />
                  <Field label="Relationship" value={session.form.relation} filled />
                  <Field label="Mobile" value={session.phone} filled />
                  <Field label="Email" value={session.email} filled />
                  <Field label="PAN" value="AKLPS****Q" filled />
                  <Field label="Bank account" value="—" />
                </Section>
              </div>
            )}

            {procStep === 2 && (
              <div className="space-y-6">
                <Section title="Step 2: Policy Search & Detailed Selection">
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {[
                      { id: "SL-2021-118822", product: "Term Plus 20", status: "Active", holder: "Ramesh Sharma" },
                      { id: "SL-2019-445522", product: "Health Shield", status: "Active", holder: "Ramesh Sharma" },
                    ].map((p) => (
                      <button
                        key={p.id}
                        onClick={() => setSelectedPolicyId(p.id)}
                        className={cn(
                          "flex-1 text-left p-4 rounded-2xl border transition-all relative overflow-hidden",
                          selectedPolicyId === p.id 
                            ? "border-primary bg-primary/5 ring-1 ring-primary shadow-soft" 
                            : "border-border bg-card hover:border-primary/40 hover:bg-muted/30"
                        )}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <div className="font-bold text-sm tracking-tight">{p.id}</div>
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-success/15 text-success uppercase">{p.status}</span>
                        </div>
                        <div className="text-[11px] text-muted-foreground">{p.product}</div>
                        {selectedPolicyId === p.id && (
                          <div className="absolute top-0 right-0 p-1">
                            <div className="size-4 rounded-full bg-primary text-white grid place-items-center">
                              <CheckCircle2 className="size-2.5" />
                            </div>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </Section>

                {selectedPolicyId && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-6"
                  >
                    {/* Section 1: Policy Holder */}
                    <div className="rounded-2xl border border-border bg-card overflow-hidden">
                      <div className="bg-muted/30 px-4 py-2.5 border-b border-border flex items-center gap-2">
                        <UserPlus className="size-3.5 text-primary" />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-foreground">Policy Holder Details</span>
                      </div>
                      <div className="p-4 grid grid-cols-3 gap-4 text-xs">
                        <FieldItem label="Full Name" value="Ramesh Sharma" />
                        <FieldItem label="DOB" value="12 Mar 1958" />
                        <FieldItem label="Occupation" value="Ex-Govt Employee" />
                        <FieldItem label="PAN" value="AKLPS****Q" />
                        <FieldItem label="Mobile" value="+91 98765 43210" />
                        <FieldItem label="City" value="Mumbai" />
                      </div>
                    </div>

                    {/* Section 2: Beneficiary Details */}
                    <div className="rounded-2xl border border-border bg-card overflow-hidden">
                      <div className="bg-muted/30 px-4 py-2.5 border-b border-border flex items-center gap-2">
                        <CheckCircle2 className="size-3.5 text-primary" />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-foreground">Beneficiary Details</span>
                      </div>
                      <div className="p-0">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-muted/10">
                              <th className="px-4 py-2 text-[10px] font-bold text-muted-foreground uppercase">Name</th>
                              <th className="px-4 py-2 text-[10px] font-bold text-muted-foreground uppercase">Relation</th>
                              <th className="px-4 py-2 text-[10px] font-bold text-muted-foreground uppercase">Share (%)</th>
                              <th className="px-4 py-2 text-[10px] font-bold text-muted-foreground uppercase text-right">Age</th>
                            </tr>
                          </thead>
                          <tbody className="text-[11px]">
                            <tr className="border-t border-border/50">
                              <td className="px-4 py-2.5 font-medium">Anita Ramesh Sharma</td>
                              <td className="px-4 py-2.5 text-muted-foreground">Daughter</td>
                              <td className="px-4 py-2.5 text-primary font-bold">100%</td>
                              <td className="px-4 py-2.5 text-right">32</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-5">
                      {/* Section 3: Loan Details */}
                      <div className="rounded-2xl border border-border bg-card overflow-hidden">
                        <div className="bg-muted/30 px-4 py-2.5 border-b border-border flex items-center gap-2">
                          <History className="size-3.5 text-primary" />
                          <span className="text-[11px] font-bold uppercase tracking-wider text-foreground">Loan Details</span>
                        </div>
                        <div className="p-4 space-y-3">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-muted-foreground">Active Loan</span>
                            <span className="font-medium text-destructive">No</span>
                          </div>
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-muted-foreground">Outstanding Amount</span>
                            <span className="font-medium">₹ 0.00</span>
                          </div>
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-muted-foreground">Last Interest Paid</span>
                            <span className="font-medium">N/A</span>
                          </div>
                        </div>
                      </div>

                      {/* Section 4: Settlement Details */}
                      <div className="rounded-2xl border border-border bg-card overflow-hidden">
                        <div className="bg-muted/30 px-4 py-2.5 border-b border-border flex items-center gap-2">
                          <FileCheck2 className="size-3.5 text-primary" />
                          <span className="text-[11px] font-bold uppercase tracking-wider text-foreground">Settlement Details</span>
                        </div>
                        <div className="p-4 space-y-3">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-muted-foreground">Sum Assured</span>
                            <span className="font-bold text-primary">₹ 25,00,000</span>
                          </div>
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-muted-foreground">Bonus Accrued</span>
                            <span className="font-medium">₹ 1,45,000</span>
                          </div>
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-muted-foreground">Settlement Type</span>
                            <span className="font-medium">Lump Sum</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Section 5: Parties Details */}
                    <div className="rounded-2xl border border-border bg-card overflow-hidden">
                      <div className="bg-muted/30 px-4 py-2.5 border-b border-border flex items-center gap-2">
                        <Workflow className="size-3.5 text-primary" />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-foreground">Third Parties & Assignees</span>
                      </div>
                      <div className="p-4 flex items-center gap-3">
                        <div className="size-10 rounded-full bg-muted grid place-items-center text-muted-foreground">
                          <ShieldCheck className="size-6 opacity-20" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-muted-foreground line-through">HDFC Bank Ltd (Hypothecation)</div>
                          <div className="text-[10px] text-success font-medium">Released on 12 Jun 2023 · No Lien Registered</div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            )}

            {procStep === 3 && (
              <div className="space-y-6">
                <Section title="Step 3: Verification & Review">
                  <div className="p-5 rounded-2xl bg-indigo-50/50 border border-indigo-100 flex gap-4">
                    <div className="size-12 rounded-2xl bg-indigo-100 text-indigo-600 grid place-items-center shrink-0">
                      <Sparkles className="size-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-indigo-900">AI Data Sync Complete</h4>
                      <p className="text-xs text-indigo-700/80 mt-1">
                        Intimation data for <b>Anita Sharma</b> has been mapped to Policy <b>{selectedPolicyId}</b>. No inconsistencies found.
                      </p>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl border border-border bg-card">
                      <div className="text-[10px] font-bold text-muted-foreground uppercase mb-2">Claimant Profile</div>
                      <div className="text-sm font-semibold">Anita Sharma</div>
                      <div className="text-xs text-muted-foreground">Daughter of Deceased</div>
                    </div>
                    <div className="p-4 rounded-xl border border-border bg-card">
                      <div className="text-[10px] font-bold text-muted-foreground uppercase mb-2">Verified Cause</div>
                      <div className="text-sm font-semibold">Cardiac Arrest</div>
                      <div className="text-xs text-muted-foreground">Mumbai, MH · 14 Apr 2025</div>
                    </div>
                  </div>
                </Section>
              </div>
            )}

            {(procStep === 4 || stage === "creating") && (
              <div className="py-10 text-center animate-in fade-in zoom-in duration-500">
                <div className="size-20 rounded-full bg-success/15 text-success grid place-items-center mx-auto mb-6">
                  {stage === "creating" ? <Loader2 className="size-10 animate-spin" /> : <CheckCircle2 className="size-10" />}
                </div>
                <h3 className="text-xl font-bold">
                  {stage === "creating" ? "Creating Claim..." : "Claim Successfully Created!"}
                </h3>
                <p className="text-sm text-muted-foreground mt-2 max-w-xs mx-auto">
                  {stage === "creating" 
                    ? "Securing your request and triggering AI verification agents." 
                    : `Claim ${claimId} has been registered and is now in your Claim Manager dashboard.`}
                </p>
                {procStep === 4 && (
                  <button 
                    onClick={startFreshCall}
                    className="mt-8 h-10 px-6 rounded-xl gradient-primary text-primary-foreground text-sm font-bold shadow-soft hover:shadow-glow transition"
                  >
                    Start New Call / Fresh Process
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Pipeline status under form */}
          <div className="mt-5 rounded-xl border border-border bg-muted/30 p-3">
            <div className="flex items-center gap-3 flex-wrap text-[11px]">
              <PipelineStep label="Intimation submitted" active={stage !== "intake"} done={stage !== "intake"} />
              <Arrow />
              <PipelineStep label="Policy fetched" active={stage === "fetching"} done={stage === "creating" || stage === "agents"} />
              <Arrow />
              <PipelineStep label="Claim created" active={stage === "creating"} done={stage === "agents"} />
              <Arrow />
              <PipelineStep label="AI agents triggered" active={stage === "agents"} done={stage === "agents" && Object.values(agents).every((s) => s === "done")} />
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between gap-3 pt-5 border-t border-border">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="size-3.5" />
              Last updated 12s ago by AI co-pilot
            </div>
            <div className="flex items-center gap-2">
              <button className="h-9 px-4 rounded-xl border border-border bg-card hover:bg-muted text-sm" onClick={() => {
                if (procStep > 1) setProcStep((procStep - 1) as any);
              }}>
                {procStep === 1 ? "Save draft" : "Back"}
              </button>
              <button
                onClick={handleSubmit}
                disabled={stage !== "intake" || (procStep === 2 && !selectedPolicyId)}
                className="h-9 px-4 rounded-xl gradient-primary text-primary-foreground text-sm font-medium shadow-soft hover:shadow-glow transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {stage === "intake" && (
                  <>
                    {procStep === 1 && "Submit Intimation"}
                    {procStep === 2 && "Continue to Review"}
                    {procStep === 3 && "Verify & Register Claim"}
                  </>
                )}
                {stage === "fetching" && <><Loader2 className="size-3.5 animate-spin" /> Fetching policy…</>}
                {stage === "creating" && <><Loader2 className="size-3.5 animate-spin" /> Creating claim…</>}
                {stage === "agents" && <><CheckCircle2 className="size-3.5" /> Claim {claimId} created</>}
              </button>
            </div>
          </div>
        </Card>

        {/* RIGHT: policy + eligibility + AI agents */}
        <div className="space-y-5 min-w-0">
          <Card title="Policy details" icon={<FileCheck2 className="size-4 text-primary" />}>
            <dl className="grid grid-cols-2 gap-x-3 gap-y-3 text-xs">
              <Detail k="Policy No." v="SL-2021-118822" />
              <Detail k="Status" v={<span className="text-success font-medium">Active</span>} />
              <Detail k="Product" v="Term Plus 20" />
              <Detail k="Inception" v="04 Jun 2021" />
              <Detail k="Maturity" v="04 Jun 2041" />
              <Detail k="Premium" v="₹ 18,400 / yr" />
              <Detail k="Sum assured" v={<span className="font-semibold text-gradient">{formatINR(2500000)}</span>} />
              <Detail k="Last paid" v="14 Mar 2025" />
            </dl>
          </Card>

          {/* AI Agents panel — appears once claim is created */}
          <Card
            title="AI Agents"
            icon={<Sparkles className="size-4 text-primary" />}
          >
            {stage !== "agents" ? (
              <div className="rounded-xl border border-dashed border-border p-4 text-center">
                <Sparkles className="size-5 text-muted-foreground mx-auto mb-2" />
                <div className="text-xs font-medium">Agents will trigger after claim creation</div>
                <div className="text-[11px] text-muted-foreground mt-1">
                  Submit the intimation to fetch policy and create the claim.
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                {AGENT_DEFS.map((a) => (
                  <AgentRow key={a.key} agent={a} status={agents[a.key]} />
                ))}
                <div className="flex items-center gap-2 pt-2 mt-1 border-t border-border">
                  <button
                    onClick={() => setComposer("whatsapp")}
                    className="flex-1 h-9 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-medium hover:bg-emerald-100 flex items-center justify-center gap-1.5 transition"
                  >
                    <MessageCircle className="size-3.5" /> WhatsApp claimant
                  </button>
                  <button
                    onClick={() => setComposer("email")}
                    className="flex-1 h-9 rounded-xl bg-sky-50 text-sky-700 text-xs font-medium hover:bg-sky-100 flex items-center justify-center gap-1.5 transition"
                  >
                    <Mail className="size-3.5" /> Email claimant
                  </button>
                </div>
              </div>
            )}
          </Card>

          <Card title="Eligibility check" icon={<ShieldCheck className="size-4 text-primary" />}>
            <div className="space-y-2">
              <CheckRow ok label="Policy in force at time of death" />
              <CheckRow ok label="Premiums paid till date" />
              <CheckRow ok label="Beyond contestability period" />
              <CheckRow ok={false} warn label="Cause requires medical proofs" />
              <CheckRow ok label="Nominee details match policy" />
            </div>
            <div className="mt-3 rounded-xl gradient-rose p-3 flex gap-2.5">
              <AlertTriangle className="size-4 text-destructive shrink-0 mt-0.5" />
              <div className="text-[11px] leading-relaxed">
                <div className="font-semibold text-foreground">Fraud screening: low risk</div>
                <div className="text-foreground/70 mt-0.5">
                  AI flagged 1 minor anomaly (claim filed within 7 days). Manual review recommended.
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <AnimatePresence>
        {composer && (
          <ComposerModal
            kind={composer}
            claimId={claimId}
            onClose={() => setComposer(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

/* ---------- AI agent row ---------- */
function AgentRow({
  agent,
  status,
}: {
  agent: { key: AgentKey; title: string; desc: string; icon: React.ComponentType<{ className?: string }>; tone: string };
  status: AgentStatus;
}) {
  const Icon = agent.icon;
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 8 }}
      animate={{ opacity: 1, x: 0 }}
      className={cn(
        "rounded-xl border border-border p-3 bg-gradient-to-br",
        agent.tone,
      )}
    >
      <div className="flex items-start gap-3">
        <div className="size-9 rounded-xl bg-white/80 grid place-items-center shrink-0 shadow-soft">
          <Icon className="size-4 text-foreground/70" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs font-semibold truncate">{agent.title}</div>
            <AgentBadge status={status} />
          </div>
          <div className="text-[11px] text-foreground/70 mt-0.5">{agent.desc}</div>
          {status === "done" && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-2 text-[11px] text-foreground/80 bg-white/70 rounded-lg px-2.5 py-1.5"
            >
              {agentResult(agent.key)}
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function agentResult(key: AgentKey) {
  switch (key) {
    case "fraud":
      return "Risk: LOW · 1 minor anomaly (claim within 7 days). No prior fraud signals.";
    case "coverage":
      return "Covered · Sum assured ₹25,00,000 payable. No exclusion clauses triggered.";
    case "docs":
      return "Need: Death cert, Hospital records, KYC of nominee, Bank passbook.";
    case "workflow":
      return "Routed to Neha Kapoor · SLA 24h · Priority HIGH.";
  }
}

function AgentBadge({ status }: { status: AgentStatus }) {
  if (status === "done")
    return (
      <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-success/15 text-success flex items-center gap-1">
        <CheckCircle2 className="size-3" /> Done
      </span>
    );
  if (status === "running")
    return (
      <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-info/15 text-info flex items-center gap-1">
        <Loader2 className="size-3 animate-spin" /> Running
      </span>
    );
  return (
    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
      Queued
    </span>
  );
}

/* ---------- Pipeline mini-steps ---------- */
function PipelineStep({ label, active, done }: { label: string; active?: boolean; done?: boolean }) {
  return (
    <div className="flex items-center gap-1.5">
      <span
        className={cn(
          "size-4 rounded-full grid place-items-center text-[9px] font-bold",
          done
            ? "bg-success text-success-foreground"
            : active
              ? "bg-primary text-primary-foreground animate-pulse"
              : "bg-muted text-muted-foreground",
        )}
      >
        {done ? "✓" : "•"}
      </span>
      <span className={cn("font-medium", done || active ? "text-foreground" : "text-muted-foreground")}>{label}</span>
    </div>
  );
}
function Arrow() {
  return <span className="text-muted-foreground/60">→</span>;
}

/* ---------- Composer Modal (WhatsApp / Email) ---------- */
function ComposerModal({
  kind,
  claimId,
  onClose,
}: {
  kind: "whatsapp" | "email";
  claimId: string;
  onClose: () => void;
}) {
  const isWa = kind === "whatsapp";
  const [body, setBody] = useState(
    isWa
      ? `Hi Anita, your claim ${claimId} has been registered with SecureLife. Please share the death certificate, hospital records, and nominee KYC at your earliest. — Priya`
      : `Dear Anita,\n\nWe have registered your death claim ${claimId} for policy SL-2021-118822. Kindly upload the following documents to proceed:\n\n• Death certificate (original)\n• Hospital discharge summary\n• Nominee KYC (PAN + Aadhaar)\n• Cancelled cheque / bank passbook\n\nWarm regards,\nPriya Sharma\nSecureLife Claims`,
  );
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    setSent(true);
    setTimeout(onClose, 1100);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-foreground/30 backdrop-blur-sm grid place-items-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 20, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 10, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl bg-card border border-border shadow-soft overflow-hidden"
      >
        <div
          className={cn(
            "flex items-center justify-between px-5 py-3.5 border-b border-border",
            isWa ? "bg-emerald-50" : "bg-sky-50",
          )}
        >
          <div className="flex items-center gap-2.5">
            <div
              className={cn(
                "size-8 rounded-xl grid place-items-center",
                isWa ? "bg-emerald-500 text-white" : "bg-sky-500 text-white",
              )}
            >
              {isWa ? <MessageCircle className="size-4" /> : <Mail className="size-4" />}
            </div>
            <div>
              <div className="text-sm font-semibold">
                {isWa ? "WhatsApp message" : "Email"} — Anita Sharma
              </div>
              <div className="text-[11px] text-muted-foreground">
                {isWa ? "+91 98xxxx2210" : "anita.sharma@gmail.com"} · Claim {claimId}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="size-8 rounded-lg hover:bg-muted grid place-items-center"
          >
            <X className="size-4" />
          </button>
        </div>

          <div className="space-y-1.5 px-5 pt-4">
              <div className="flex items-center gap-2">
                <label className="text-[11px] text-muted-foreground w-12 text-right">To</label>
                <input
                  defaultValue="anita.sharma@gmail.com"
                  className="flex-1 h-8 px-2 rounded-lg border border-transparent bg-muted/50 text-xs focus:bg-background focus:border-input outline-none transition-all"
                />
              </div>
              <div className="flex items-center gap-2">
                <label className="text-[11px] text-muted-foreground w-12 text-right">Cc</label>
                <input
                  placeholder="Add carbon copy..."
                  className="flex-1 h-8 px-2 rounded-lg border border-transparent bg-muted/50 text-xs focus:bg-background focus:border-input outline-none transition-all"
                />
              </div>
              <div className="flex items-center gap-2">
                <label className="text-[11px] text-muted-foreground w-12 text-right">Subject</label>
                <input
                  defaultValue={`Claim ${claimId} — document checklist`}
                  className="flex-1 h-8 px-2 rounded-lg border border-transparent bg-muted/50 text-xs font-medium focus:bg-background focus:border-input outline-none transition-all"
                />
              </div>
            </div>
        <div className="p-5 pt-2 space-y-4">
          <div className="space-y-1.5 ">
            <label className="text-[11px] text-muted-foreground">
              {isWa ? "Message" : "Body"}
            </label>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={isWa ? 5 : 9}
              className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-1 focus:ring-ring resize-none leading-relaxed"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="text-[11px] text-muted-foreground flex items-center gap-1.5">
              <Sparkles className="size-3 text-primary" /> Drafted by AI · editable
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={onClose}
                className="h-9 px-3 rounded-xl border border-border text-sm hover:bg-muted"
              >
                Cancel
              </button>
              <button
                onClick={handleSend}
                disabled={sent}
                className={cn(
                  "h-9 px-4 rounded-xl text-sm font-medium text-white flex items-center gap-2 transition shadow-soft",
                  isWa ? "bg-emerald-500 hover:bg-emerald-600" : "bg-sky-500 hover:bg-sky-600",
                  sent && "opacity-80",
                )}
              >
                {sent ? (
                  <>
                    <CheckCircle2 className="size-4" /> Sent
                  </>
                ) : (
                  <>
                    <Send className="size-3.5" /> Send {isWa ? "WhatsApp" : "Email"}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ---------- shared bits ---------- */
function Card({
  children,
  title,
  icon,
  className,
}: {
  children: React.ReactNode;
  title?: string;
  icon?: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "rounded-2xl bg-card border border-border shadow-soft p-5",
        className,
      )}
    >
      {title && (
        <div className="flex items-center gap-2 mb-4">
          {icon}
          <h3 className="text-sm font-semibold tracking-tight">{title}</h3>
        </div>
      )}
      {children}
    </section>
  );
}

function StatusPill({ status }: { status: "done" | "running" | "pending" }) {
  if (status === "done")
    return (
      <span className="text-[10px] font-medium px-2 py-1 rounded-full bg-success/10 text-success flex items-center gap-1">
        <CheckCircle2 className="size-3" /> Done
      </span>
    );
  if (status === "running")
    return (
      <span className="text-[10px] font-medium px-2 py-1 rounded-full bg-info/10 text-info flex items-center gap-1">
        <Loader2 className="size-3 animate-spin" /> Running
      </span>
    );
  return (
    <span className="text-[10px] font-medium px-2 py-1 rounded-full bg-muted text-muted-foreground">
      Pending
    </span>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2.5">
      <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">
        {title}
      </div>
      <div className="space-y-2.5">{children}</div>
    </div>
  );
}

function Field({ label, value, filled }: { label: string; value: string; filled?: boolean }) {
  return (
    <div>
      <label className="text-[11px] text-muted-foreground">{label}</label>
      <div
        className={cn(
          "mt-1 h-9 px-3 rounded-lg border text-sm flex items-center justify-between",
          filled
            ? "bg-accent/40 border-accent text-foreground"
            : "bg-muted border-input text-muted-foreground",
        )}
      >
        <span className="truncate">{value}</span>
        {filled && <Sparkles className="size-3 text-primary shrink-0 ml-2" />}
      </div>
    </div>
  );
}

function Detail({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div>
      <div className="text-muted-foreground text-[11px]">{k}</div>
      <div className="mt-0.5 font-medium">{v}</div>
    </div>
  );
}

function CheckRow({ ok, warn, label }: { ok: boolean; warn?: boolean; label: string }) {
  return (
    <div className="flex items-center justify-between rounded-lg px-3 py-2 bg-muted/40">
      <span className="text-xs">{label}</span>
      {ok ? (
        <span className="size-5 rounded-full bg-success/15 text-success grid place-items-center">
          <CheckCircle2 className="size-3.5" />
        </span>
      ) : (
        <span
          className={cn(
            "size-5 rounded-full grid place-items-center",
            warn ? "bg-warning/20 text-warning-foreground" : "bg-destructive/15 text-destructive",
          )}
        >
          <AlertTriangle className="size-3.5" />
        </span>
      )}
    </div>
  );
}
function FieldItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-muted-foreground text-[10px] uppercase font-bold tracking-tighter">{label}</div>
      <div className="mt-0.5 font-semibold text-foreground">{value}</div>
    </div>
  );
}

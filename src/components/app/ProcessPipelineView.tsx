import { 
  History, 
  Workflow, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  Play, 
  ShieldAlert,
  Search
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const PIPELINE_DATA = [
  { id: "INT-8822", claimant: "Anita Sharma", policy: "SL-2021-118822", date: "20 Apr 2026", status: "Stuck", reason: "AI Doc Validation Failed - Signature Mismatch", type: "Mail" },
  { id: "INT-8845", claimant: "Rohit Verma", policy: "SL-2019-445522", date: "20 Apr 2026", status: "Processing", reason: "Fetching Bank details", type: "Call" },
  { id: "INT-8810", claimant: "Priya Koor", policy: "SL-2022-990011", date: "19 Apr 2026", status: "Stuck", reason: "Missing Death Cert Stamp", type: "WhatsApp" },
  { id: "INT-8799", claimant: "Suresh Mani", policy: "SL-2020-223311", date: "18 Apr 2026", status: "Completed", reason: "-", type: "Call" },
];

export function ProcessPipelineView() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Process Pipeline</h2>
          <p className="text-sm text-muted-foreground">Monitor and resume active intimations under process.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input 
              placeholder="Filter intimations..." 
              className="h-9 w-64 pl-9 pr-3 rounded-lg border border-border bg-card text-xs focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-soft">
        <table className="w-full text-left border-collapse">
          <thead className="bg-muted/30">
            <tr>
              <th className="px-6 py-4 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Intimation ID</th>
              <th className="px-6 py-4 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Claimant</th>
              <th className="px-6 py-4 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Source</th>
              <th className="px-6 py-4 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Remarks / Why Stuck</th>
              <th className="px-6 py-4 text-[11px] font-bold text-muted-foreground uppercase tracking-wider text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {PIPELINE_DATA.map((row, i) => (
              <motion.tr 
                key={row.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="hover:bg-muted/20 transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="font-bold text-sm text-primary">{row.id}</div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">{row.policy}</div>
                </td>
                <td className="px-6 py-4 text-sm font-medium">{row.claimant}</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-muted text-[10px] font-bold">
                    {row.type}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className={cn(
                    "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase",
                    row.status === "Stuck" ? "bg-destructive/15 text-destructive" :
                    row.status === "Processing" ? "bg-info/15 text-info animate-pulse" :
                    "bg-success/15 text-success"
                  )}>
                    {row.status === "Stuck" && <ShieldAlert className="size-3" />}
                    {row.status === "Processing" && <Clock className="size-3" />}
                    {row.status === "Completed" && <CheckCircle2 className="size-3" />}
                    {row.status}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className={cn(
                    "text-[11px] leading-relaxed",
                    row.status === "Stuck" ? "text-destructive/80 font-medium" : "text-muted-foreground"
                  )}>
                    {row.reason}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  {row.status === "Stuck" ? (
                    <button className="h-8 px-3 rounded-lg gradient-primary text-white text-[10px] font-bold shadow-soft flex items-center gap-1.5 ml-auto hover:shadow-glow transition">
                      <Play className="size-3" /> Continue Process
                    </button>
                  ) : (
                    <button className="h-8 px-3 rounded-lg border border-border text-xs font-medium hover:bg-muted ml-auto">
                      View
                    </button>
                  )}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

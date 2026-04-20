import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type ViewKey = "live" | "manager" | "officer" | "pipeline" | "settings";

const allTabs: { key: ViewKey; label: string }[] = [
  { key: "live", label: "Live Call Interface" },
  { key: "manager", label: "Claim Manager" },
  { key: "officer", label: "Intake Officer" },
];

export function ViewTabs({
  value,
  onChange,
  allowed,
}: {
  value: ViewKey;
  onChange: (v: ViewKey) => void;
  allowed: ViewKey[];
}) {
  const tabs = allTabs.filter((t) => allowed.includes(t.key));
  return (
    <div className="inline-flex p-1 rounded-full bg-muted border border-border">
      {tabs.map((t) => {
        const active = value === t.key;
        return (
          <button
            key={t.key}
            onClick={() => onChange(t.key)}
            className={cn(
              "relative px-4 py-1.5 text-sm rounded-full transition-colors",
              active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {active && (
              <motion.span
                layoutId="tab-pill"
                className="absolute inset-0 rounded-full gradient-primary shadow-soft"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative">{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

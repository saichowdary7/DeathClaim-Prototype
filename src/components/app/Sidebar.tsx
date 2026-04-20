import { Link } from "@tanstack/react-router";
import {
  Phone,
  Settings,
  Shield,
  LogOut,
  Workflow,
} from "lucide-react";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";

import { ViewKey } from "./ViewTabs";

const items = [
  { icon: Phone, label: "Live Call", view: "live" },
  { icon: Workflow, label: "Process Pipeline", view: "pipeline" },
  { icon: Settings, label: "Settings", view: "settings" },
];

export function Sidebar({ view, setView }: { view: ViewKey; setView: (v: ViewKey) => void }) {
  const { user, logout } = useAuth();

  return (
    <aside className="hidden md:flex w-[72px] shrink-0 flex-col items-center bg-sidebar border-r border-sidebar-border py-5 gap-2">
      <Link to="/" className="size-11 rounded-2xl gradient-primary grid place-items-center shadow-glow mb-2">
        <Shield className="size-5 text-primary-foreground" />
      </Link>
      <div className="h-px w-8 bg-sidebar-border my-2" />
      <nav className="flex-1 flex flex-col gap-1.5">
        {items.map((it, i) => (
          <button
            key={it.label}
            title={it.label}
            onClick={() => setView(it.view as any)}
            className={cn(
              "size-11 rounded-xl grid place-items-center relative transition-all group",
              view === it.view
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground"
            )}
          >
            <it.icon className="size-5" />
            {view === it.view && (
              <span className="absolute -left-3 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-full gradient-primary" />
            )}
          </button>
        ))}
      </nav>
      <button
        onClick={logout}
        title={`Sign out (${user?.name})`}
        className="size-11 rounded-xl grid place-items-center text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition"
      >
        <LogOut className="size-5" />
      </button>
    </aside>
  );
}

import { Search, Bell, Activity, ChevronDown, Phone, Mail, MessageCircle, UserPlus, Plus } from "lucide-react";
import { useAuth, type Role } from "@/lib/auth";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { SessionData, SessionType } from "@/lib/sessionData";

const roleLabel: Record<Role, string> = {
  agent: "Call Agent",
  manager: "Claim Manager",
  officer: "Intake Officer",
};

export function TopBar({ 
  sessions = [], 
  activeId, 
  onSwitch, 
  onAdd 
}: { 
  sessions?: SessionData[]; 
  activeId?: string; 
  onSwitch?: (id: string) => void;
  onAdd?: (type: SessionType) => void;
}) {
  const { user, switchRole, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [showAdd, setShowAdd] = useState(false);

  return (
    <header className="h-16 shrink-0 flex items-center gap-4 px-6 border-b border-border bg-card/60 backdrop-blur-xl sticky top-0 z-30">
      <div className="flex-1 flex items-center gap-3 ml-2">
        <div className="flex items-center gap-1 bg-muted/40 p-1 rounded-xl border border-border">
          {sessions.map((s) => (
            <button
              key={s.id}
              onClick={() => onSwitch?.(s.id)}
              className={cn(
                "h-8 px-3 rounded-lg text-[11px] font-bold transition-all flex items-center gap-2",
                activeId === s.id ? "bg-card text-primary shadow-soft" : "text-muted-foreground hover:bg-card/50"
              )}
            >
              {s.type === "call" && <Phone className="size-3" />}
              {s.type === "mail" && <Mail className="size-3" />}
              {s.type === "whatsapp" && <MessageCircle className="size-3" />}
              {s.name}
              {activeId === s.id && <span className="size-1.5 rounded-full bg-primary animate-pulse" />}
            </button>
          ))}
          
          <div className="relative">
            <button 
              onClick={() => setShowAdd(!showAdd)}
              className={cn(
                "size-8 rounded-lg grid place-items-center transition-colors",
                showAdd ? "bg-primary text-primary-foreground" : "hover:bg-card text-muted-foreground"
              )}
            >
              <Plus className="size-3.5" />
            </button>

            {showAdd && (
              <div className="absolute left-0 mt-2 w-40 rounded-xl bg-card border border-border shadow-elevated p-1 z-50 animate-in fade-in zoom-in-95 duration-100">
                {(["call", "mail", "whatsapp"] as SessionType[]).map(t => (
                  <button
                    key={t}
                    onClick={() => {
                      onAdd?.(t);
                      setShowAdd(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg text-[11px] font-bold uppercase hover:bg-muted flex items-center gap-2"
                  >
                    {t === "call" && <Phone className="size-3" />}
                    {t === "mail" && <Mail className="size-3" />}
                    {t === "whatsapp" && <MessageCircle className="size-3" />}
                    New {t}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full gradient-mint">
        <Activity className="size-3.5 text-foreground/70" />
        <span className="text-xs font-medium">128 active claims</span>
      </div>

      <button className="relative size-10 rounded-xl hover:bg-muted grid place-items-center transition">
        <Bell className="size-4.5 text-muted-foreground" />
        <span className="absolute top-2 right-2 size-2 rounded-full bg-destructive ring-2 ring-card" />
      </button>

      <div className="relative">
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex items-center gap-2.5 pl-1 pr-2 py-1 rounded-full hover:bg-muted transition"
        >
          <div className="size-8 rounded-full gradient-primary text-primary-foreground grid place-items-center text-xs font-semibold">
            {user?.avatar}
          </div>
          <div className="hidden sm:block text-left">
            <div className="text-xs font-medium leading-tight">{user?.name}</div>
            <div className="text-[10px] text-muted-foreground leading-tight">
              {user && roleLabel[user.role]}
            </div>
          </div>
          <ChevronDown className="size-3.5 text-muted-foreground" />
        </button>
        {open && (
          <div className="absolute right-0 top-12 w-64 rounded-2xl bg-card border border-border shadow-elevated p-2 z-50">
            <div className="px-3 py-2 text-[10px] uppercase tracking-wider text-muted-foreground">
              Switch demo role
            </div>
            {(["agent", "manager", "officer"] as Role[]).map((r) => (
              <button
                key={r}
                onClick={() => {
                  switchRole(r);
                  setOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-muted flex items-center justify-between ${
                  user?.role === r ? "bg-muted font-medium" : ""
                }`}
              >
                {roleLabel[r]}
                {user?.role === r && <span className="text-[10px] text-primary">active</span>}
              </button>
            ))}
            <div className="h-px bg-border my-2" />
            <button
              onClick={logout}
              className="w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-destructive/10 hover:text-destructive"
            >
              Sign out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

import { createFileRoute, Navigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useAuth, type Role } from "@/lib/auth";
import { Sidebar } from "@/components/app/Sidebar";
import { TopBar } from "@/components/app/TopBar";
import { ViewTabs, type ViewKey } from "@/components/app/ViewTabs";
import { LiveCallView } from "@/components/app/LiveCallView";
import { ClaimManagerView } from "@/components/app/ClaimManagerView";
import { IntakeOfficerView } from "@/components/app/IntakeOfficerView";
import { ProcessPipelineView } from "@/components/app/ProcessPipelineView";
import { SettingsView } from "@/components/app/SettingsView";

import { INITIAL_SESSIONS, type SessionData, type SessionType } from "@/lib/sessionData";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const roleViews: Record<Role, ViewKey[]> = {
  agent: ["live", "pipeline", "settings"],
  manager: ["manager"],
  officer: ["officer"],
};

function HomePage() {
  const { user } = useAuth();
  const allowed: ViewKey[] = user ? roleViews[user.role] : ["live"];
  const [view, setView] = useState<ViewKey>(allowed[0]);
  
  // Multitasking session states
  const [sessions, setSessions] = useState<SessionData[]>(INITIAL_SESSIONS);
  const [activeSessionId, setActiveSessionId] = useState<string>(INITIAL_SESSIONS[0].id);

  const activeSession = sessions.find(s => s.id === activeSessionId) || sessions[0];

  const addSession = (type: SessionType) => {
    const newId = `S-${Date.now()}`;
    const newSession: SessionData = {
      id: newId,
      type,
      name: "New Request",
      phone: "+91 00000 00000",
      email: "pending@insurance.com",
      aiFill: 0,
      transcript: [{ who: "agent", t: `Started new ${type} session.` }],
      form: { 
        deceasedName: "", dob: "", dod: "", cause: "", place: "", 
        claimantName: "", relation: "" 
      }
    };
    setSessions([...sessions, newSession]);
    setActiveSessionId(newId);
  };

  // Snap view back to the allowed one when role changes (top-bar switcher)
  useEffect(() => {
    if (!allowed.includes(view)) setView(allowed[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.role]);

  if (!user) return <Navigate to="/login" />;

  return (
    <div className="min-h-screen flex bg-background">
      <Sidebar view={view} setView={setView} />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar 
          sessions={sessions} 
          activeId={activeSessionId} 
          onSwitch={setActiveSessionId} 
          onAdd={addSession} 
        />
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 min-w-0">
          <div className="mb-5 flex items-center justify-between flex-wrap gap-3">
            <ViewTabs value={view} onChange={setView} allowed={allowed} />
            <div className="text-xs text-muted-foreground hidden md:block">
              Signed in as <span className="font-medium text-foreground">{user.name}</span>
            </div>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {view === "live" && <LiveCallView session={activeSession} />}
              {view === "manager" && <ClaimManagerView />}
              {view === "officer" && <IntakeOfficerView />}
              {view === "pipeline" && <ProcessPipelineView />}
              {view === "settings" && <SettingsView />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

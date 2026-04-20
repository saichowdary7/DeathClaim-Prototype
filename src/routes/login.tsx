import { createFileRoute, useNavigate, Navigate } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Phone, Briefcase, ClipboardList, ArrowRight, KeyRound, Mail, Sparkles } from "lucide-react";
import { useAuth, DEMO_ACCOUNTS, type Role } from "@/lib/auth";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

const roleIcon: Record<Role, typeof Phone> = {
  agent: Phone,
  manager: Briefcase,
  officer: ClipboardList,
};

const roleGradient: Record<Role, string> = {
  agent: "gradient-sky",
  manager: "gradient-soft",
  officer: "gradient-mint",
};

function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to="/" />;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const res = login(email, password);
      setLoading(false);
      if (res.ok) {
        toast.success("Welcome back!", { description: "Signed in successfully." });
        navigate({ to: "/" });
      } else {
        toast.error("Login failed", { description: res.error });
      }
    }, 400);
  };

  const fillDemo = (acc: (typeof DEMO_ACCOUNTS)[number]) => {
    setEmail(acc.email);
    setPassword(acc.password);
  };

  return (
    <div className="min-h-screen w-full grid lg:grid-cols-2 bg-background">
      {/* Left brand panel */}
      <div className="relative hidden lg:flex flex-col justify-between p-12 overflow-hidden">
        <div className="absolute inset-0 gradient-soft opacity-70" />
        <div className="absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full gradient-primary opacity-20 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[480px] h-[480px] rounded-full gradient-sky opacity-50 blur-3xl" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="size-11 rounded-2xl gradient-primary grid place-items-center shadow-glow">
            <Shield className="size-5 text-primary-foreground" />
          </div>
          <div>
            <div className="font-semibold text-lg tracking-tight">SecureLife</div>
            <div className="text-xs text-muted-foreground">Death Claim Management</div>
          </div>
        </div>

        <div className="relative z-10 space-y-6 max-w-md">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-strong text-xs font-medium">
            <Sparkles className="size-3.5 text-primary" />
            AI-powered claims platform
          </div>
          <h1 className="text-5xl font-semibold tracking-tight leading-[1.05]">
            Resolve claims with <span className="text-gradient">empathy & speed</span>
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Live call co-pilot, intelligent intake, and a manager cockpit — all in one calm,
            modern workspace.
          </p>
          <div className="grid grid-cols-3 gap-3 pt-4">
            {[
              { k: "12k+", v: "Claims/yr" },
              { k: "92%", v: "Auto-fill" },
              { k: "3.4d", v: "Avg TAT" },
            ].map((s) => (
              <div key={s.v} className="rounded-2xl glass-strong p-4">
                <div className="text-2xl font-semibold text-gradient">{s.k}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-xs text-muted-foreground">
          © 2025 SecureLife Insurance · Demo build
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex items-center justify-center p-6 sm:p-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="size-10 rounded-2xl gradient-primary grid place-items-center">
              <Shield className="size-5 text-primary-foreground" />
            </div>
            <div className="font-semibold">SecureLife</div>
          </div>

          <h2 className="text-3xl font-semibold tracking-tight">Sign in</h2>
          <p className="text-muted-foreground mt-2">
            Use a demo account below or enter credentials.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Email</label>
              <div className="relative mt-1.5">
                <Mail className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@securelife.com"
                  className="w-full h-11 pl-10 pr-3 rounded-xl border border-input bg-card focus:outline-none focus:ring-2 focus:ring-ring/40 focus:border-ring text-sm transition"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Password</label>
              <div className="relative mt-1.5">
                <KeyRound className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-11 pl-10 pr-3 rounded-xl border border-input bg-card focus:outline-none focus:ring-2 focus:ring-ring/40 focus:border-ring text-sm transition"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-xl gradient-primary text-primary-foreground font-medium shadow-glow hover:shadow-elevated transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? "Signing in…" : (<>Sign in <ArrowRight className="size-4" /></>)}
            </button>
          </form>

          <div className="mt-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px flex-1 bg-border" />
              <span className="text-xs text-muted-foreground">Demo accounts (click to fill)</span>
              <div className="h-px flex-1 bg-border" />
            </div>
            <div className="space-y-2.5">
              {DEMO_ACCOUNTS.map((acc) => {
                const Icon = roleIcon[acc.role];
                return (
                  <button
                    key={acc.role}
                    type="button"
                    onClick={() => fillDemo(acc)}
                    className="w-full text-left rounded-2xl border border-border bg-card hover:border-ring/50 hover:shadow-soft transition-all p-3.5 flex items-center gap-3 group"
                  >
                    <div className={`size-10 rounded-xl ${roleGradient[acc.role]} grid place-items-center`}>
                      <Icon className="size-4.5 text-foreground/70" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm">{acc.label}</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
                          {acc.email}
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground truncate mt-0.5">
                        {acc.description}
                      </div>
                    </div>
                    <div className="text-[10px] font-mono text-muted-foreground">
                      {acc.password}
                    </div>
                  </button>
                );
              })}
            </div>
            <p className="mt-4 text-[11px] text-muted-foreground leading-relaxed">
              <span className="font-medium">Token:</span> a mock JWT is created on sign-in and stored
              in <code className="px-1 rounded bg-muted">localStorage</code>. No backend, no real
              authentication — purely a frontend demo.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

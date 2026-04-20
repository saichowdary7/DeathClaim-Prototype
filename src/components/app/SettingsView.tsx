import { 
  User, 
  MapPin, 
  ShieldCheck, 
  Key, 
  Bell, 
  FileUp, 
  CheckCircle2,
  UploadCloud,
  FileText
} from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function SettingsView() {
  const { user } = useAuth();
  const [files, setFiles] = useState<string[]>(["Experience_Cert.pdf", "Internal_SOP.docx"]);

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Agent Settings</h2>
        <p className="text-sm text-muted-foreground">Manage your profile, system preferences, and personal documents.</p>
      </div>

      <div className="grid md:grid-cols-[1fr_280px] gap-8">
        <div className="space-y-6">
          {/* Profile Section */}
          <div className="p-6 rounded-2xl border border-border bg-card shadow-soft">
            <div className="flex items-center gap-4 mb-6">
              <div className="size-16 rounded-2xl gradient-primary text-primary-foreground grid place-items-center text-xl font-bold shadow-glow">
                {user?.avatar}
              </div>
              <div>
                <h3 className="text-lg font-bold">{user?.name}</h3>
                <p className="text-xs text-muted-foreground">Level 4 Claim Agent · Agent ID: AGT-9922</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success/15 text-success text-[10px] font-bold">
                    <ShieldCheck className="size-3" /> Certified Expert
                  </span>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-muted-foreground uppercase">Email Address</label>
                <div className="h-10 px-3 rounded-lg bg-muted flex items-center text-sm">{user?.name.toLowerCase().replace(' ', '.')}@insurance.com</div>
              </div>
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-muted-foreground uppercase">Employee Phone</label>
                <div className="h-10 px-3 rounded-lg bg-muted flex items-center text-sm">+91 99880 77112</div>
              </div>
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-muted-foreground uppercase">Assigned Region</label>
                <div className="h-10 px-3 rounded-lg bg-muted flex items-center text-sm gap-2">
                  <MapPin className="size-3.5 text-muted-foreground" /> Mumbai Central Hub
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-muted-foreground uppercase">Working Shift</label>
                <div className="h-10 px-3 rounded-lg bg-muted flex items-center text-sm">09:00 AM - 06:00 PM IST</div>
              </div>
            </div>
          </div>

          {/* Document Management */}
          <div className="p-6 rounded-2xl border border-border bg-card shadow-soft">
            <h3 className="text-sm font-bold flex items-center gap-2 mb-4">
              <FileUp className="size-4 text-primary" /> Personal Documents & Files
            </h3>
            
            <div className="border-2 border-dashed border-border rounded-xl p-8 text-center bg-muted/20 hover:bg-muted/30 transition-colors cursor-pointer group">
              <div className="size-12 rounded-full bg-muted grid place-items-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                <UploadCloud className="size-6 text-muted-foreground" />
              </div>
              <div className="text-sm font-bold">Click to upload or drag & drop</div>
              <p className="text-[11px] text-muted-foreground mt-1">SOPs, Experience Letters, or Identity Proofs (PDF, JPG up to 10MB)</p>
            </div>

            <div className="mt-6 space-y-2">
              <div className="text-[10px] font-bold text-muted-foreground uppercase mb-2">Recent Files</div>
              {files.map(f => (
                <div key={f} className="flex items-center justify-between p-3 rounded-xl border border-border bg-background hover:bg-muted/20 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="size-8 rounded-lg bg-indigo-50 text-indigo-600 grid place-items-center">
                      <FileText className="size-4" />
                    </div>
                    <div>
                      <div className="text-xs font-medium">{f}</div>
                      <div className="text-[10px] text-muted-foreground">Added 2 days ago</div>
                    </div>
                  </div>
                  <CheckCircle2 className="size-4 text-success" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-5 rounded-2xl border border-border bg-card shadow-soft">
            <h4 className="text-xs font-bold uppercase tracking-wider mb-4">Quick Actions</h4>
            <div className="space-y-2">
              <button className="w-full h-10 px-4 rounded-xl border border-border text-[11px] font-bold flex items-center gap-3 hover:bg-muted transition text-left">
                <Key className="size-4 text-muted-foreground" /> Change Password
              </button>
              <button className="w-full h-10 px-4 rounded-xl border border-border text-[11px] font-bold flex items-center gap-3 hover:bg-muted transition text-left">
                <Bell className="size-4 text-muted-foreground" /> Notification Settings
              </button>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-glow">
            <h4 className="text-xs font-bold uppercase tracking-wider mb-2 opacity-80">Security Status</h4>
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-4" />
              <div className="text-sm font-bold">Advanced Protection On</div>
            </div>
            <p className="text-[10px] mt-2 opacity-80 leading-relaxed">
              Your account is secured with 2FA and biometric auth for claim approvals.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

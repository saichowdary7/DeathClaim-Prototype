export type Priority = "HIGH" | "MEDIUM" | "LOW";
export type ClaimStage =
  | "New"
  | "Assigned"
  | "In Progress"
  | "Pending Docs"
  | "Approved"
  | "Rejected";

export type Claim = {
  id: string;
  policyNo: string;
  claimant: string;
  deceased: string;
  product: string;
  sumAssured: number;
  priority: Priority;
  stage: ClaimStage;
  officer: string | null;
  slaHours: number;
  intimationDate: string;
  city: string;
  cause: string;
};

const officers = ["Neha Kapoor", "Arjun Mehta", "Rohit Verma", "Priya Sharma", "Kavya Iyer"];

export const CLAIMS: Claim[] = [
  { id: "C-1042", policyNo: "SL-2021-118822", claimant: "Anita Sharma", deceased: "Ramesh Sharma", product: "Term Plus 20", sumAssured: 2500000, priority: "HIGH", stage: "New", officer: null, slaHours: 2, intimationDate: "2025-04-18", city: "Mumbai", cause: "Cardiac arrest" },
  { id: "C-1043", policyNo: "SL-2018-554310", claimant: "Mohan Verma", deceased: "Sita Verma", product: "Whole Life Secure", sumAssured: 1200000, priority: "MEDIUM", stage: "New", officer: null, slaHours: 8, intimationDate: "2025-04-19", city: "Pune", cause: "Natural" },
  { id: "C-1031", policyNo: "SL-2020-998722", claimant: "Rita D'Souza", deceased: "Joseph D'Souza", product: "Term Pro 30", sumAssured: 7500000, priority: "HIGH", stage: "Assigned", officer: "Neha Kapoor", slaHours: 1, intimationDate: "2025-04-17", city: "Bengaluru", cause: "Accident" },
  { id: "C-1022", policyNo: "SL-2017-441120", claimant: "Karan Mehta", deceased: "Suresh Mehta", product: "Endowment 15", sumAssured: 3000000, priority: "MEDIUM", stage: "In Progress", officer: "Arjun Mehta", slaHours: 24, intimationDate: "2025-04-15", city: "Delhi", cause: "Illness" },
  { id: "C-1023", policyNo: "SL-2019-884302", claimant: "Lakshmi Iyer", deceased: "Krishnan Iyer", product: "ULIP Wealth", sumAssured: 5000000, priority: "HIGH", stage: "In Progress", officer: "Priya Sharma", slaHours: 4, intimationDate: "2025-04-16", city: "Chennai", cause: "Cardiac arrest" },
  { id: "C-1015", policyNo: "SL-2016-220011", claimant: "Suresh Patel", deceased: "Mira Patel", product: "Term Plus 20", sumAssured: 800000, priority: "LOW", stage: "Pending Docs", officer: "Neha Kapoor", slaHours: 72, intimationDate: "2025-04-10", city: "Ahmedabad", cause: "Natural" },
  { id: "C-1001", policyNo: "SL-2015-110044", claimant: "Vikram Singh", deceased: "Harpreet Singh", product: "Money Back Plan", sumAssured: 2000000, priority: "LOW", stage: "Approved", officer: "Arjun Mehta", slaHours: 0, intimationDate: "2025-04-02", city: "Chandigarh", cause: "Illness" },
  { id: "C-0998", policyNo: "SL-2014-000099", claimant: "Deepa Rao", deceased: "Madhav Rao", product: "Term Pro 30", sumAssured: 1500000, priority: "HIGH", stage: "Rejected", officer: "Priya Sharma", slaHours: 0, intimationDate: "2025-03-28", city: "Hyderabad", cause: "Suspicious — fraud flag" },
];

export const STAGES: ClaimStage[] = ["New", "Assigned", "In Progress", "Pending Docs", "Approved", "Rejected"];

export const OFFICERS = officers.map((name, i) => ({
  id: `OF-${100 + i}`,
  name,
  active: 12 - i * 2,
  resolvedToday: 4 + i,
  avgTatHours: 14 + i * 3,
  load: [62, 48, 75, 35, 80][i] ?? 50,
  avatar: name.split(" ").map((p) => p[0]).join(""),
}));

export const formatINR = (n: number) =>
  "₹ " + n.toLocaleString("en-IN", { maximumFractionDigits: 0 });

export const TRANSCRIPT = [
  { who: "agent" as const, t: "Good morning, this is Priya from SecureLife Insurance. How may I help you?" },
  { who: "caller" as const, t: "Hello, my father passed away last week. I want to file a death claim." },
  { who: "agent" as const, t: "I'm very sorry for your loss. May I have the policy number, please?" },
  { who: "caller" as const, t: "Yes, it's SL-2021-118822." },
  { who: "agent" as const, t: "Thank you. I have the policy on screen. Could you confirm the deceased's name and date of birth?" },
  { who: "caller" as const, t: "Ramesh Sharma, born 12 March 1958." },
  { who: "agent" as const, t: "Got it. The cause of death?" },
  { who: "caller" as const, t: "Cardiac arrest, on 14 April." },
];

export const NEXT_ACTIONS = [
  { icon: "FileCheck2", title: "Verify policy status", status: "done" as const, desc: "Policy active, premiums paid" },
  { icon: "ShieldCheck", title: "Run fraud screening", status: "running" as const, desc: "Checking flags..." },
  { icon: "Mail", title: "Send document checklist", status: "pending" as const, desc: "Email + WhatsApp" },
  { icon: "UserPlus", title: "Assign Intake Officer", status: "pending" as const, desc: "Suggested: Neha Kapoor" },
];

export const COMMUNICATIONS = [
  { type: "call" as const, who: "Priya Sharma (Agent)", at: "10:32 AM", text: "Initial intimation call — 8 min, transcript captured" },
  { type: "email" as const, who: "Claims Bot", at: "10:38 AM", text: "Sent document checklist & condolence email to anita.sharma@gmail.com" },
  { type: "whatsapp" as const, who: "Claims Bot", at: "10:39 AM", text: "WhatsApp acknowledgement delivered to +91 98xxxx2210" },
  { type: "system" as const, who: "Claim Manager", at: "11:05 AM", text: "Claim assigned to Neha Kapoor (Intake Officer)" },
  { type: "email" as const, who: "Anita Sharma", at: "01:14 PM", text: "Uploaded death certificate and 2 hospital records" },
  { type: "system" as const, who: "AI Verifier", at: "01:16 PM", text: "OCR completed — 94% confidence, no anomalies detected" },
];

export const ACTIVITY = [
  { at: "10:32 AM", actor: "Priya Sharma", action: "Created claim from live call", tag: "Call Agent" },
  { at: "10:36 AM", actor: "AI Co-pilot", action: "Auto-filled intimation form (87% fields)", tag: "AI" },
  { at: "11:05 AM", actor: "Arjun Mehta", action: "Assigned claim to Neha Kapoor", tag: "Manager" },
  { at: "01:16 PM", actor: "AI Verifier", action: "Verified death certificate via OCR", tag: "AI" },
  { at: "02:40 PM", actor: "Neha Kapoor", action: "Marked KYC verification complete", tag: "Officer" },
];

export const PROCESS_STEPS = [
  { key: "intimation", label: "Intimation captured", done: true },
  { key: "assigned", label: "Assigned to Officer", done: true },
  { key: "docs", label: "Documents collected", done: true },
  { key: "verification", label: "Verification & OCR", done: true },
  { key: "investigation", label: "Field investigation", done: false, current: true },
  { key: "approval", label: "Manager approval", done: false },
  { key: "payout", label: "Payout initiated", done: false },
];

export type SessionType = "call" | "mail" | "whatsapp";

export interface SessionData {
  id: string;
  type: SessionType;
  name: string;
  phone: string;
  email: string;
  aiFill: number;
  transcript: { who: "agent" | "caller"; t: string }[];
  form: {
    deceasedName: string;
    dob: string;
    dod: string;
    cause: string;
    place: string;
    claimantName: string;
    relation: string;
  };
}

export const INITIAL_SESSIONS: SessionData[] = [
  {
    id: "S-1",
    type: "call",
    name: "Anita Sharma",
    phone: "+91 98xxxx2210",
    email: "anita.sharma@gmail.com",
    aiFill: 34,
    transcript: [
      { who: "agent", t: "Good morning, this is Priya from SecureLife. How can I help you?" },
      { who: "caller", t: "Hello, my father passed away last week. I want to file a death claim." },
      { who: "agent", t: "I'm very sorry for your loss. May I have the policy number, please?" },
      { who: "caller", t: "Yes, it's SL-2021-118822." },
    ],
    form: {
      deceasedName: "Ramesh Sharma",
      dob: "12 Mar 1958",
      dod: "14 Apr 2025",
      cause: "Cardiac Arrest",
      place: "Mumbai, MH",
      claimantName: "Anita Sharma",
      relation: "Daughter",
    }
  },
  {
    id: "S-2",
    type: "mail",
    name: "Rohit Verma",
    phone: "+91 88xxxx3344",
    email: "rohit.v@outlook.com",
    aiFill: 65,
    transcript: [
      { who: "caller", t: "Subject: Death Claim Intimation - SL-2019-445522. My brother Rohit passed away." },
      { who: "agent", t: "Received your email, Rohit. We are processing the request. Please provide discharge summary." },
    ],
    form: {
      deceasedName: "Sanjay Verma",
      dob: "05 Jul 1982",
      dod: "18 Apr 2026",
      cause: "Accident",
      place: "Delhi, NK",
      claimantName: "Rohit Verma",
      relation: "Brother",
    }
  },
  {
    id: "S-3",
    type: "whatsapp",
    name: "Priya Kaur",
    phone: "+91 77xxxx9988",
    email: "priya.k@gmail.com",
    aiFill: 12,
    transcript: [
      { who: "caller", t: "Hi, I need help with a claim for my mother." },
      { who: "agent", t: "Sure Priya, I can help. Please share the mother's name and policy number." },
    ],
    form: {
      deceasedName: "Sukhwinder Kaur",
      dob: "10 Oct 1965",
      dod: "19 Apr 2026",
      cause: "Natural Causes",
      place: "Chandigarh",
      claimantName: "Priya Kaur",
      relation: "Daughter",
    }
  }
];

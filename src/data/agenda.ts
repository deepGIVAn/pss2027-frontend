/**
 * PSS 2027 agenda data.
 * Source: "PROGRAM PLANNING.xlsx" → "Agenda" tab (Day 1 + Day 2, panelists block).
 * Typos in the sheet are normalised here (e.g. "Kaynote" → keynote, "Condolensces" → "Condolences").
 * Keynote numbers from the sheet are intentionally not shown: they are duplicated/out of order in the source.
 */

export type DayId = "day1" | "day2";

export type SessionType =
  | "registration"
  | "welcome"
  | "keynote"
  | "panel"
  | "break"
  | "special"
  | "close";

export interface Person {
  id: string;
  name: string;
  /** Short descriptor shown under the name */
  role?: string;
  /** Path under /public. Omit to render an initials avatar. */
  photo?: string;
  country?: string;
}

export interface Session {
  id: string;
  /** 24h "HH:MM", Asia/Kolkata */
  start: string;
  minutes: number;
  type: SessionType;
  title: string;
  /** Short context line, e.g. "Country Chapter · UAE" */
  tag?: string;
  speakerIds?: string[];
  /** Name shown when the speaker is not a person (e.g. "PSAI for PSAI") */
  speakerLabel?: string;
  panelistIds?: string[];
}

export interface Day {
  id: DayId;
  label: string;
  dateLabel: string;
  /** ISO date */
  date: string;
  sessions: Session[];
}

export const FLAGS: Record<string, string> = {
  India: "/images/flags/flag-of-india.png",
  "United Kingdom": "/images/flags/flag-of-the-united-kingdom.png",
  Israel: "/images/flags/flag-of-israel.png",
  Singapore: "/images/flags/flag-of-singapore.png",
  Germany: "/images/flags/flag-of-germany.png",
  Malaysia: "/images/flags/flag-of-malaysia.png",
  "South Africa": "/images/flags/flag-of-south-africa.png",
};

export const VENUE = "PSS 2027, New Delhi";
export const TIMEZONE = "Asia/Kolkata";

export const PEOPLE: Record<string, Person> = {
  sandeep: { id: "sandeep", name: "Sandeep Amar Gupta", role: "PSS 2027 Chair", photo: "/images/delegates/sandeep-amar-gupta.webp", country: "India" },
  esther: { id: "esther", name: "Esther Indurkar", role: "PSAI President", photo: "/images/delegates/esther-indurkar.jpg", country: "India" },
  neerja: { id: "neerja", name: "Neerja Singh", role: "GSF President", photo: "/images/neerja-singh.webp", country: "India" },
  maria: { id: "maria", name: "Maria Franzoni", role: "Author, The Bookability Formula™", photo: "/images/maria_franzoni.avif", country: "United Kingdom" },
  nick: { id: "nick", name: "Nick Jonsson", role: "Keynote Speaker", photo: "/images/nick3.webp", country: "Singapore" },
  eytan: { id: "eytan", name: "Eytan Segev, CSP", role: "The Face Reader", photo: "/images/eytan.webp", country: "Israel" },
  joyce: { id: "joyce", name: "Joyce", role: "Keynote Speaker" },
  shiv: { id: "shiv", name: "Shiv Khera", role: "Author, Educator, Business Consultant", photo: "/images/shiv-khera.webp", country: "India" },
  preeti: { id: "preeti", name: "Dr Priti Batra", role: "Identity Expansion Strategist", photo: "/images/delegates/dr-priti-batra.avif", country: "India" },
  chantelle: { id: "chantelle", name: "Chantelle Botha", role: "Keynote Speaker", photo: "/images/chantelle-botha.avif", country: "South Africa" },
  ilja: { id: "ilja", name: "Ilja Grzeskowitz, CSP", role: "Keynote Speaker", photo: "/images/ilja-grzeskowitz.webp", country: "Germany" },
  taryn: { id: "taryn", name: "Taryn-Lee Kearney, CSP", role: "Keynote Speaker", photo: "/images/taryn-lee.webp", country: "South Africa" },
  himanshi: { id: "himanshi", name: "Lt Col Himanshi Singh (Retd)", role: "Keynote Speaker", photo: "/images/himanshi-singh.avif", country: "India" },
  jonathan: { id: "jonathan", name: "Jonathan Low, CSP", role: "Keynote Speaker", photo: "/images/jonathan-low.webp", country: "Malaysia" },
  andrew: { id: "andrew", name: "Andrew Chow, CSP", role: "AI Transformation Speaker & Strategist", photo: "/images/delegates/andrew-chow-csp.avif" },
  navin: { id: "navin", name: "Navin Nair", role: "Keynote Speaker" },
  hariett: { id: "hariett", name: "Hariett", role: "Keynote Speaker" },
  shridhar: { id: "shridhar", name: "Shridhar Sampat", role: "PSAI UAE" },
  rajesh: { id: "rajesh", name: "Rajesh Pathak", role: "PSAI Nepal" },
  ridha: { id: "ridha", name: "Ridha", role: "PSAI Sri Lanka" },
  // Panelists
  deepak: { id: "deepak", name: "Deepak Bansal", role: "CHRO" },
  ankit: { id: "ankit", name: "Ankit Gupta", role: "International Trade" },
  abhitabh: { id: "abhitabh", name: "Dr Abhitabh", role: "CBO, Ace Insurance" },
  shreya: { id: "shreya", name: "Shreya Bharadwaj Pilani", role: "Speakers' Agent & Corporate Connector" },
};

export const DAYS: Day[] = [
  {
    id: "day1",
    label: "Day 1",
    dateLabel: "9th January 2027",
    date: "2027-01-09",
    sessions: [
      { id: "d1-reg", start: "08:30", minutes: 60, type: "registration", title: "Registration" },
      { id: "d1-chair", start: "09:30", minutes: 10, type: "welcome", title: "PSS 2027 Chair", tag: "Opening address", speakerIds: ["sandeep"] },
      { id: "d1-psai", start: "09:40", minutes: 10, type: "welcome", title: "PSAI President", tag: "Address", speakerIds: ["esther"] },
      { id: "d1-gsf", start: "09:50", minutes: 20, type: "welcome", title: "GSF President", tag: "Address", speakerIds: ["neerja"] },
      { id: "d1-k1", start: "10:10", minutes: 25, type: "keynote", title: "Keynote", speakerIds: ["maria"] },
      { id: "d1-k2", start: "10:35", minutes: 25, type: "keynote", title: "Keynote", speakerIds: ["nick"] },
      { id: "d1-tea1", start: "11:00", minutes: 20, type: "break", title: "Tea / Coffee Break" },
      { id: "d1-k3", start: "11:20", minutes: 25, type: "keynote", title: "Keynote", speakerIds: ["eytan"] },
      { id: "d1-k4", start: "11:45", minutes: 25, type: "keynote", title: "Keynote", speakerIds: ["joyce"] },
      { id: "d1-k5", start: "12:10", minutes: 25, type: "keynote", title: "Keynote", tag: "PSAI Global", speakerLabel: "PSAI Global" },
      { id: "d1-k6", start: "12:35", minutes: 45, type: "keynote", title: "Keynote", speakerIds: ["shiv"] },
      { id: "d1-lunch", start: "13:20", minutes: 40, type: "break", title: "Lunch Break" },
      { id: "d1-panel", start: "14:00", minutes: 40, type: "panel", title: "Panel Discussion", panelistIds: ["deepak", "ankit", "abhitabh", "shreya"] },
      { id: "d1-gsf-u25", start: "14:40", minutes: 10, type: "special", title: "GSF", tag: "Under 25", speakerLabel: "U 25" },
      { id: "d1-sponsor", start: "14:50", minutes: 10, type: "special", title: "Sponsor Spotlight", tag: "Sponsor", speakerIds: ["preeti"] },
      { id: "d1-book", start: "15:00", minutes: 60, type: "special", title: "PSAI Book Launch", tag: "PSAI" },
      { id: "d1-tea2", start: "16:00", minutes: 20, type: "break", title: "Tea / Coffee Break" },
      { id: "d1-k18", start: "16:20", minutes: 15, type: "keynote", title: "Keynote", tag: "Member Keynote", speakerLabel: "PSAI for PSAI" },
      { id: "d1-k19", start: "16:35", minutes: 15, type: "keynote", title: "Keynote", tag: "Member Keynote", speakerLabel: "PSAI for PSAI" },
      { id: "d1-k7", start: "16:50", minutes: 25, type: "keynote", title: "Keynote", speakerIds: ["chantelle"] },
      { id: "d1-end", start: "17:15", minutes: 0, type: "close", title: "Day 1 Ends" },
    ],
  },
  {
    id: "day2",
    label: "Day 2",
    dateLabel: "10th January 2027",
    date: "2027-01-10",
    sessions: [
      { id: "d2-reg", start: "08:30", minutes: 60, type: "registration", title: "Registration" },
      { id: "d2-k1", start: "09:30", minutes: 25, type: "keynote", title: "Keynote", speakerIds: ["ilja"] },
      { id: "d2-k2", start: "09:55", minutes: 25, type: "keynote", title: "Keynote", speakerIds: ["taryn"] },
      { id: "d2-k3", start: "10:20", minutes: 25, type: "keynote", title: "Keynote", speakerIds: ["himanshi"] },
      { id: "d2-k4", start: "10:45", minutes: 15, type: "keynote", title: "Keynote", tag: "Member Keynote", speakerLabel: "PSAI for PSAI" },
      { id: "d2-k5", start: "11:00", minutes: 15, type: "keynote", title: "Keynote", tag: "Member Keynote", speakerLabel: "PSAI for PSAI" },
      { id: "d2-tea1", start: "11:15", minutes: 20, type: "break", title: "Tea / Coffee Break" },
      { id: "d2-cond", start: "11:35", minutes: 5, type: "special", title: "PSAI Condolences", tag: "PSAI" },
      { id: "d2-uae", start: "11:40", minutes: 15, type: "keynote", title: "Keynote", tag: "Country Chapter · UAE", speakerIds: ["shridhar"] },
      { id: "d2-nepal", start: "11:55", minutes: 15, type: "keynote", title: "Keynote", tag: "Country Chapter · Nepal", speakerIds: ["rajesh"] },
      { id: "d2-sl", start: "12:10", minutes: 15, type: "keynote", title: "Keynote", tag: "Country Chapter · Sri Lanka", speakerIds: ["ridha"] },
      { id: "d2-2028", start: "12:25", minutes: 10, type: "special", title: "PSS 2028 Announcement" },
      { id: "d2-photo", start: "12:35", minutes: 15, type: "special", title: "Group Photo" },
      { id: "d2-lunch", start: "12:50", minutes: 40, type: "break", title: "Lunch Break" },
      { id: "d2-interactive", start: "13:30", minutes: 45, type: "special", title: "Interactive Session", tag: "Interactive", speakerIds: ["andrew"] },
      { id: "d2-k6", start: "14:15", minutes: 25, type: "keynote", title: "Keynote", speakerIds: ["navin"] },
      { id: "d2-k7", start: "14:40", minutes: 25, type: "keynote", title: "Keynote", speakerIds: ["hariett"] },
      { id: "d2-k8", start: "15:05", minutes: 25, type: "keynote", title: "Keynote", speakerIds: ["jonathan"] },
      { id: "d2-tea2", start: "15:30", minutes: 20, type: "break", title: "Tea / Coffee Break" },
      { id: "d2-fac", start: "15:50", minutes: 20, type: "special", title: "Speakers Facilitation" },
      { id: "d2-mgmt", start: "16:10", minutes: 15, type: "special", title: "New Management Team Introduction" },
      { id: "d2-vol", start: "16:25", minutes: 20, type: "special", title: "Volunteers Acknowledgement" },
      { id: "d2-close", start: "16:45", minutes: 10, type: "close", title: "PSS 2027 Chair", tag: "Closing", speakerIds: ["sandeep"] },
      { id: "d2-end", start: "16:55", minutes: 0, type: "close", title: "Summit Ends" },
    ],
  },
];

/* ----------------------------- helpers ----------------------------- */

export const TYPE_LABEL: Record<SessionType, string> = {
  registration: "Registration",
  welcome: "Welcome",
  keynote: "Keynote",
  panel: "Panel",
  break: "Break",
  special: "Special",
  close: "Closing",
};

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

export const fmtClock = (mins: number) => {
  const h24 = Math.floor(mins / 60) % 24;
  const m = mins % 60;
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return { time: `${h12}:${String(m).padStart(2, "0")}`, meridiem: h24 >= 12 ? "PM" : "AM" };
};

export const sessionStart = (s: Session) => toMin(s.start);
export const sessionEnd = (s: Session) => toMin(s.start) + s.minutes;

export const fmtDuration = (minutes: number) => {
  if (minutes >= 60 && minutes % 60 === 0) return `${minutes / 60} hr`;
  if (minutes > 60) return `${Math.floor(minutes / 60)} hr ${minutes % 60} min`;
  return `${minutes} min`;
};

export const initials = (name: string) =>
  name
    .replace(/\(.*?\)/g, "")
    .replace(/,.*$/, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");

/** Programme sessions = everything except registration, breaks and end markers. */
export function summitStats() {
  const people = new Set<string>();
  let sessions = 0;
  let keynotes = 0;
  for (const d of DAYS) {
    for (const s of d.sessions) {
      if (!["registration", "break"].includes(s.type) && s.minutes > 0) sessions++;
      if (s.type === "keynote") keynotes++;
      s.speakerIds?.forEach((i) => people.add(i));
      s.panelistIds?.forEach((i) => people.add(i));
    }
  }
  return { sessions, keynotes, speakers: people.size };
}

export function dayStats(day: Day) {
  const speakerIds = new Set<string>();
  let keynotes = 0;
  for (const s of day.sessions) {
    if (s.type === "keynote") keynotes++;
    s.speakerIds?.forEach((id) => speakerIds.add(id));
    s.panelistIds?.forEach((id) => speakerIds.add(id));
  }
  return { keynotes, speakers: speakerIds.size, sessions: day.sessions.length };
}

/** Builds an .ics file (floating Asia/Kolkata times) for a whole day. */
export function buildIcs(day: Day) {
  const ymd = day.date.replace(/-/g, "");
  const stamp = (mins: number) => `${ymd}T${String(Math.floor(mins / 60)).padStart(2, "0")}${String(mins % 60).padStart(2, "0")}00`;
  const esc = (t: string) => t.replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//PSS 2027//Agenda//EN", "CALSCALE:GREGORIAN"];
  for (const s of day.sessions) {
    const who = [
      ...(s.speakerIds ?? []).map((id) => PEOPLE[id]?.name),
      s.speakerLabel,
    ].filter(Boolean).join(", ");
    const end = s.minutes > 0 ? sessionEnd(s) : sessionStart(s) + 5;
    lines.push(
      "BEGIN:VEVENT",
      `UID:${s.id}@pss2027`,
      `DTSTART;TZID=${TIMEZONE}:${stamp(sessionStart(s))}`,
      `DTEND;TZID=${TIMEZONE}:${stamp(end)}`,
      `SUMMARY:${esc(who ? `${s.title} — ${who}` : s.title)}`,
      `DESCRIPTION:${esc(["Professional Speakers Summit 2027", ...(s.speakerIds ?? []).map((id) => [PEOPLE[id]?.name, PEOPLE[id]?.role].filter(Boolean).join(", "))].join("\n"))}`,
      `LOCATION:${esc(VENUE)}`,
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

/** Speakers who have a profile on /speakers. */
export const HAS_PROFILE = new Set([
  "maria", "nick", "eytan", "shiv", "ilja", "jonathan", "neerja", "taryn", "himanshi", "chantelle",
]);

/** .ics for a single session. */
export function buildSessionIcs(day: Day, session: Session) {
  return buildIcs({ ...day, sessions: [session] });
}

/**
 * PSS 2027 agenda data.
 * Source: "PROGRAM PLANNING 2.xlsx" → "Agenda" tab (Day 1, Gala Dinner & Awards Night, Day 2) and
 * "Topic & Expertise" tab (topics, countries).
 * Typos in the sheet are normalised here (e.g. "Kaynote" → keynote, "Condolensces" → "Condolences").
 * Keynote / talk numbers from the sheet are intentionally not shown.
 */

export type DayId = "day1" | "day2";

export type SessionType =
  | "registration"
  | "welcome"
  | "keynote"
  | "panel"
  | "break"
  | "special"
  | "close"
  /** A heading row inside a day (no time), e.g. "Gala Dinner & Awards Night" */
  | "section";

export interface Person {
  id: string;
  name: string;
  /** Short descriptor shown under the name */
  role?: string;
  /** Path under /public. Omit to show the blank placeholder. */
  photo?: string;
  /** Finalised talk title, from the "Topic & Expertise" sheet */
  topic?: string;
  /** Second line of the talk title, if the sheet has one */
  topicSub?: string;
  country?: string;
}

export interface Session {
  id: string;
  /** 24h "HH:MM", Asia/Kolkata */
  start: string;
  minutes: number;
  type: SessionType;
  title: string;
  /** Short context line, e.g. "U 25" or "Book Launch" */
  tag?: string;
  speakerIds?: string[];
  /** Name shown when the speaker is not a person (e.g. "PSAI for PSAI") */
  speakerLabel?: string;
  panelistIds?: string[];
  /** Host of a panel or session (shown as "Host") */
  hostId?: string;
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
  "United Arab Emirates": "/images/flags/flag-of-uae.svg",
  Nepal: "/images/flags/flag-of-nepal.svg",
  Nigeria: "/images/flags/flag-of-nigeria.svg",
  USA: "/images/flags/flag-of-usa.svg",
  "Sri Lanka": "/images/flags/flag-of-sri-lanka.svg",
};

export const VENUE = "PSS 2027, New Delhi";
export const TIMEZONE = "Asia/Kolkata";

export const PEOPLE: Record<string, Person> = {
  sandeep: { id: "sandeep", name: "Sandeep Amar Guppta", photo: "/images/delegates/sandeep-amar-gupta.webp", country: "India" },
  esther: { id: "esther", name: "Esther Indurkar", photo: "/images/delegates/esther-indurkar.jpg", country: "India" },
  neerja: { id: "neerja", name: "Neerja Singh", photo: "/images/neerja-singh.webp", country: "India", topic: "Amplify What Matters", topicSub: "Closing the Integrity Gap Before it Closes Us." },
  maria: { id: "maria", name: "Maria Franzoni", photo: "/images/maria_franzoni.avif", country: "United Kingdom", topic: "How to Stay Bookable Whatever Comes Next.", topicSub: "Amplify what makes you distinctive. Flourish in a changing market." },
  nick: { id: "nick", name: "Nick Jonsson", photo: "/images/nick3.webp", country: "Singapore", topic: "From Isolation to Connection", topicSub: "Why Vulnerability Is the Courage We Need to Flourish" },
  shiv: { id: "shiv", name: "Shiv Khera", photo: "/images/shiv-khera.webp", country: "India", topic: "Turn Setbacks into Comebacks", topicSub: "Cope with the Current Crisis • Prepare for Success and Win • Motivate Yourself and Others • Gain a Winner’s edge" },
  preeti: { id: "preeti", name: "Dr. Priti Batra", photo: "/images/delegates/dr-priti-batra.avif", country: "India", topic: "Don’t Create a Vision, Create a Reality" },
  chantelle: { id: "chantelle", name: "Chantelle Botha", photo: "/images/chantelle-botha.avif", country: "South Africa", topic: "Conscious Choice: The Art of Co-Creating Impact" },
  ilja: { id: "ilja", name: "Ilja Grzeskowitz", photo: "/images/ilja-grzeskowitz.webp", country: "Germany", topic: "The Art of Reinvention: How to Smell Change Before It Smells You" },
  taryn: { id: "taryn", name: "Taryn-Lee Kearney", photo: "/images/taryn-lee.webp", country: "South Africa", topic: "The Human Algorithm", topicSub: "Curiosity. Connection. Change" },
  himanshi: { id: "himanshi", name: "Lt Col Himanshi Singh (Retd)", photo: "/images/himanshi-singh.avif", country: "India", topic: "“Beyond the Uniform: Leadership Lessons That Every Speaker Should Know”" },
  jonathan: { id: "jonathan", name: "Jonathan Low", photo: "/images/jonathan-low.webp", country: "Malaysia", topic: "Speak to Achieve", topicSub: "Amplify Your Influence, Value & Impact" },
  andrew: { id: "andrew", name: "Andrew Chow", photo: "/images/delegates/andrew-chow-csp.avif", country: "Singapore", topic: "The AI Mirror: Your Expertise, Amplified" },
  navin: { id: "navin", name: "Navin Nair", country: "Malaysia", topic: "Building Your Vocal Image: From Speaking to Influence & Leading" },
  hariett: { id: "hariett", name: "Harriet L Russell", country: "USA", topic: "Flourish with Multicultural Intelligence: On & Off Stage" },
  shridhar: { id: "shridhar", name: "Shridhar Sampath", country: "United Arab Emirates", topic: "Table of Eight — The Positive Power of Collaboration" },
  rajesh: { id: "rajesh", name: "Rajesh Pathak", photo: "/images/delegates/rajesh-pathak.jpeg", country: "Nepal", topic: "TBD" },
  ridha: { id: "ridha", name: "Ridha Alayad", country: "Sri Lanka", topic: "Style vs Substance: Striking the Perfect Balance" },
  john: { id: "john", name: "John V Jayakumar", photo: "/images/delegates/john-v-jayakumar.jpg", country: "India", topic: "It’s Time to Build" },
  astha: { id: "astha", name: "Aastha Tatia", photo: "/images/delegates/aastha-tatia.jpg", country: "India", topic: "Amplify What's Authentic: From Being Heard to Being Felt" },
  vijay: { id: "vijay", name: "Vijay Sheshadri", photo: "/images/delegates/vijay-sheshadiri.jpg", country: "India", topic: "The Art of Aura Farming", topicSub: "Creating Relevance, Connection and Impact on Stage with New-Generation Audiences" },
  sonali: { id: "sonali", name: "Flt Lt Sonali Shirpurkar (Retd)", photo: "/images/delegates/sonali-shirpurkar.jpg", country: "India", topic: "The Emotions in Motion" },
  tanya: { id: "tanya", name: "Tanya Mehra", photo: "/images/delegates/tanya-mehra.jpg", country: "India", topic: "Authenticity Does Not Make Sense - What Then Deserves to be Amplified" },
  // Gala Dinner talks (the sheet lists only the name there, so no topic is shown)
  huzaifa: { id: "huzaifa", name: "Dr. Huzaifa Khorakiwala", photo: "/images/dr-huzaifa-khorakiwala.webp", country: "India" },
  anuj: { id: "anuj", name: "Anuj Sawhney", photo: "/images/anuj-sawhney.webp", country: "India" },
  // Panelists
  abhitabh: { id: "abhitabh", name: "Dr. Abhitabh Gupta", role: "CBO, Ace Insurance" },
  deepak: { id: "deepak", name: "Deepak Bansal", role: "CHRO, Royal Cyber Inc." },
  shreya: { id: "shreya", name: "Shreya Pilani", role: "Founder, The Brilliance Collective" },
  ankit: { id: "ankit", name: "Ankit Jain", role: "Trade Commissioner" },
  shikhar: { id: "shikhar", name: "Shikhar Gupta", role: "ED Sriram Pistons" },
};

export const DAYS: Day[] = [
  {
    id: "day1",
    label: "Day 1",
    dateLabel: "9th January 2027",
    date: "2027-01-09",
    sessions: [
      { id: "d1-reg", start: "08:30", minutes: 60, type: "registration", title: "Registration" },
      { id: "d1-chair", start: "09:30", minutes: 10, type: "welcome", title: "PSS 2027 Chair", speakerIds: ["sandeep"] },
      { id: "d1-psai", start: "09:40", minutes: 10, type: "welcome", title: "PSAI President", speakerIds: ["esther"] },
      { id: "d1-gsf", start: "09:50", minutes: 20, type: "welcome", title: "GSF President", speakerIds: ["neerja"] },
      { id: "d1-k1", start: "10:10", minutes: 25, type: "keynote", title: "Keynote", speakerIds: ["maria"] },
      { id: "d1-k2", start: "10:35", minutes: 25, type: "keynote", title: "Keynote", speakerIds: ["nick"] },
      { id: "d1-tea1", start: "11:00", minutes: 20, type: "break", title: "Tea / Coffee Break" },
      { id: "d1-k3", start: "11:20", minutes: 25, type: "keynote", title: "Keynote", speakerIds: ["taryn"] },
      { id: "d1-k4", start: "11:45", minutes: 25, type: "keynote", title: "Keynote", speakerIds: ["john"] },
      { id: "d1-k5", start: "12:10", minutes: 45, type: "keynote", title: "Keynote", speakerIds: ["shiv"] },
      { id: "d1-lunch", start: "12:55", minutes: 40, type: "break", title: "Lunch Break" },
      { id: "d1-panel", start: "13:35", minutes: 40, type: "panel", title: "Panel", panelistIds: ["abhitabh", "deepak", "shreya", "ankit", "shikhar"], hostId: "sandeep" },
      { id: "d1-gsf-u25", start: "14:15", minutes: 10, type: "special", title: "GSF U25 Announcement" },
      { id: "d1-sponsor", start: "14:25", minutes: 10, type: "special", title: "Sponsor", speakerIds: ["preeti"] },
      { id: "d1-book", start: "14:35", minutes: 60, type: "special", title: "PSAI", tag: "Book Launch" },
      { id: "d1-tea2", start: "15:35", minutes: 20, type: "break", title: "Tea / Coffee Break" },
      { id: "d1-k6", start: "15:55", minutes: 15, type: "keynote", title: "Keynote", speakerIds: ["astha"] },
      { id: "d1-k7", start: "16:10", minutes: 15, type: "keynote", title: "Keynote", speakerIds: ["vijay"] },
      { id: "d1-k8", start: "16:25", minutes: 25, type: "keynote", title: "Keynote", speakerIds: ["chantelle"] },
      { id: "d1-end", start: "16:50", minutes: 0, type: "close", title: "Day 1 - Ends" },
      { id: "g-head", start: "18:30", minutes: 0, type: "section", title: "Gala Dinner & Awards Night" },
      { id: "g-intro", start: "18:30", minutes: 15, type: "special", title: "Introduction, Welcome, Lamp Lighting & Ganesh Vandana" },
      { id: "g-talk1", start: "18:45", minutes: 15, type: "special", title: "Talk", speakerIds: ["huzaifa"] },
      { id: "g-talk2", start: "19:00", minutes: 15, type: "special", title: "Talk", speakerIds: ["anuj"] },
      { id: "g-talk3", start: "19:15", minutes: 15, type: "special", title: "Talk", tag: "Chancellor Maharishi University" },
      { id: "g-raksha1", start: "19:30", minutes: 5, type: "special", title: "Performance Raksha" },
      { id: "g-awards", start: "19:35", minutes: 45, type: "special", title: "Awards" },
      { id: "g-raksha2", start: "20:20", minutes: 5, type: "special", title: "Performance Raksha" },
      { id: "g-meet", start: "20:25", minutes: 40, type: "special", title: "Meet & Greet" },
      { id: "g-dinner", start: "21:05", minutes: 0, type: "special", title: "Dinner" },
    ],
  },
  {
    id: "day2",
    label: "Day 2",
    dateLabel: "10th January 2027",
    date: "2027-01-10",
    sessions: [
      { id: "d2-leadership", start: "07:30", minutes: 90, type: "special", title: "PSAI Leadership Meet" },
      { id: "d2-reg", start: "08:30", minutes: 60, type: "registration", title: "Registration" },
      { id: "d2-k1", start: "09:30", minutes: 25, type: "keynote", title: "Keynote", speakerIds: ["ilja"] },
      { id: "d2-k2", start: "09:55", minutes: 25, type: "keynote", title: "Keynote", speakerIds: ["hariett"] },
      { id: "d2-k3", start: "10:20", minutes: 25, type: "keynote", title: "Keynote", speakerIds: ["himanshi"] },
      { id: "d2-k4", start: "10:45", minutes: 15, type: "keynote", title: "Keynote", speakerIds: ["sonali"] },
      { id: "d2-k5", start: "11:00", minutes: 15, type: "keynote", title: "Keynote", speakerIds: ["tanya"] },
      { id: "d2-tea1", start: "11:15", minutes: 20, type: "break", title: "Tea / Coffee Break" },
      { id: "d2-cond", start: "11:35", minutes: 5, type: "special", title: "PSAI", tag: "Condolences" },
      { id: "d2-uae", start: "11:40", minutes: 15, type: "keynote", title: "Keynote", speakerIds: ["shridhar"] },
      { id: "d2-nepal", start: "11:55", minutes: 15, type: "keynote", title: "Keynote", speakerIds: ["rajesh"] },
      { id: "d2-sl", start: "12:10", minutes: 15, type: "keynote", title: "Keynote", speakerIds: ["ridha"] },
      { id: "d2-2028", start: "12:25", minutes: 10, type: "special", title: "PSS 2028 Announcement" },
      { id: "d2-photo", start: "12:35", minutes: 15, type: "special", title: "Group Photo" },
      { id: "d2-lunch", start: "12:50", minutes: 40, type: "break", title: "Lunch Break" },
      { id: "d2-interactive", start: "13:30", minutes: 45, type: "special", title: "Interactive", speakerIds: ["andrew"] },
      { id: "d2-k6", start: "14:15", minutes: 25, type: "keynote", title: "Keynote", speakerIds: ["navin"] },
      { id: "d2-k7", start: "14:40", minutes: 25, type: "keynote", title: "Keynote", speakerIds: ["jonathan"] },
      { id: "d2-activity", start: "15:05", minutes: 25, type: "special", title: "Group Activity", tag: "What Are You Carrying Home" },
      { id: "d2-tea2", start: "15:30", minutes: 20, type: "break", title: "Tea / Coffee Break" },
      { id: "d2-fac", start: "15:50", minutes: 20, type: "special", title: "Speakers Felicitate (Chair + President)" },
      { id: "d2-mgmt", start: "16:10", minutes: 15, type: "special", title: "New PSAI Team Introduction (Esther)" },
      { id: "d2-vol", start: "16:25", minutes: 20, type: "special", title: "Volunteers Acknowledgement (Divesh Soni)" },
      { id: "d2-close", start: "16:45", minutes: 10, type: "close", title: "PSS 2027 Chair", speakerIds: ["sandeep"] },
      { id: "d2-end", start: "16:55", minutes: 0, type: "close", title: "Day 2 - Summit Ends" },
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
  section: "Section",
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
      if (s.type === "section") continue;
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
    if (s.type === "section") continue;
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
    if (s.type === "section") continue;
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
      `DESCRIPTION:${esc(["Professional Speakers Summit 2027", ...(s.speakerIds ?? []).flatMap((id) => [[PEOPLE[id]?.name, PEOPLE[id]?.role].filter(Boolean).join(", "), PEOPLE[id]?.topic ? `Topic: ${PEOPLE[id]?.topic}` : ""]).filter(Boolean)].join("\n"))}`,
      `LOCATION:${esc(VENUE)}`,
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

/** Agenda person id -> id of the same speaker in SPEAKERS_DATA (the pop-up on the /speakers page). */
export const PROFILE_ID: Record<string, string> = {
  maria: "maria-franzoni",
  nick: "nick-jonsson",
  shiv: "shiv-khera",
  ilja: "ilja-grzeskowitz",
  jonathan: "jonathan-low",
  neerja: "neerja-singh",
  taryn: "taryn-lee-kearney",
  himanshi: "himanshi-singh",
  chantelle: "chantelle-botha",
  huzaifa: "dr-huzaifa-khorakiwala",
  anuj: "anuj-sawhney",
};

/** .ics for a single session. */
export function buildSessionIcs(day: Day, session: Session) {
  return buildIcs({ ...day, sessions: [session] });
}

/* ------------------------- calendar events ------------------------- */

export interface CalendarEvent {
  title: string;
  /** UTC milliseconds */
  start: number;
  /** UTC milliseconds */
  end: number;
  details: string;
  location: string;
}

/** Local India time (minutes after midnight on `date`) to UTC milliseconds. IST is UTC+05:30. */
function istToUtcMs(date: string, minutes: number) {
  const [y, m, d] = date.split("-").map(Number);
  return Date.UTC(y, m - 1, d, 0, 0) + (minutes - 330) * 60000;
}

export function sessionEvent(day: Day, s: Session): CalendarEvent {
  const who = [...(s.speakerIds ?? []).map((id) => PEOPLE[id]?.name), s.speakerLabel].filter(Boolean).join(", ");
  const lines = ["Professional Speakers Summit 2027"];
  for (const id of s.speakerIds ?? []) {
    const p = PEOPLE[id];
    if (p?.topic) lines.push(`${p.name}: ${p.topic}`);
  }
  const end = s.minutes > 0 ? sessionEnd(s) : sessionStart(s) + 5;
  return {
    title: who ? `${s.title} — ${who}` : s.title,
    start: istToUtcMs(day.date, sessionStart(s)),
    end: istToUtcMs(day.date, end),
    details: lines.join("\n"),
    location: VENUE,
  };
}

export function dayEvent(day: Day): CalendarEvent {
  const first = day.sessions[0];
  const last = day.sessions[day.sessions.length - 1];
  const end = last.minutes > 0 ? sessionEnd(last) : sessionStart(last);
  return {
    title: `PSS 2027 – ${day.label}`,
    start: istToUtcMs(day.date, sessionStart(first)),
    end: istToUtcMs(day.date, end),
    details: `Professional Speakers Summit 2027 – ${day.label} (${day.dateLabel})`,
    location: VENUE,
  };
}

/** Deep links for the web calendars. iCal / Apple uses the .ics file. */
export function calendarLinks(e: CalendarEvent) {
  const z = (ms: number) => new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  const iso = (ms: number) => new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z");
  const enc = encodeURIComponent;
  return {
    google:
      `https://www.google.com/calendar/render?action=TEMPLATE&text=${enc(e.title)}` +
      `&dates=${z(e.start)}/${z(e.end)}&details=${enc(e.details)}&location=${enc(e.location)}`,
    zoho:
      `https://calendar.zoho.in/zc/createevent/#start=${z(e.start)}&end=${z(e.end)}` +
      `&title=${enc(e.title)}&location=${enc(e.location)}&desc=${enc(e.details)}`,
    outlook:
      `https://outlook.live.com/calendar/0/deeplink/compose?path=${enc("/calendar/action/compose")}&rru=addevent` +
      `&subject=${enc(e.title)}&startdt=${enc(iso(e.start))}&enddt=${enc(iso(e.end))}` +
      `&body=${enc(e.details)}&location=${enc(e.location)}`,
  };
}

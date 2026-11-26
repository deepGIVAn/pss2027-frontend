"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  IconAward,
  IconBook2,
  IconCamera,
  IconCalendarPlus,
  IconClock,
  IconDownload,
  IconCoffee,
  IconFlag,
  IconHeart,
  IconHeartHandshake,
  IconClipboardCheck,
  IconHandClick,
  IconMicrophone2,
  IconMicrophone,
  IconSchool,
  IconSpeakerphone,
  IconStar,
  IconToolsKitchen2,
  IconUsersGroup,
  IconUsersPlus,
  IconSearch,
  IconX,
} from "@tabler/icons-react";
import {
  DAYS,
  FLAGS,
  PEOPLE,
  buildIcs,
  buildSessionIcs,
  fmtClock,
  fmtDuration,
  sessionEnd,
  sessionStart,
  type Day,
  type Person,
  type Session,
  type SessionType,
} from "@/src/data/agenda";
import { cn } from "@/src/lib/utils";

type Filter = "all" | "keynote" | "other" | "breaks";
type Icon = typeof IconMicrophone;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "keynote", label: "Keynotes" },
  { id: "other", label: "Panel & special" },
  { id: "breaks", label: "Lunch & tea" },
];

const INK = "#0A0B11";
/** One avatar size for every person on the page. */
const AVATAR = 72;
/** Blank silhouette used when a person has no photo yet (already used on the Delegates page). */
const PLACEHOLDER = "/images/delegates/placeholder.png";
const TEXT2 = "#3F454D"; // secondary text, AA contrast on white
const MUTED = "#5B616A";
const LINE = "rgba(10,11,17,0.12)";

/** solid, punchy type colours: bg + text (used for chips and icon badges) */
const CHIP: Record<SessionType, { bg: string; fg: string }> = {
  registration: { bg: "#4B5058", fg: "#FFFFFF" },
  welcome: { bg: "#CEAC44", fg: "#0A0B11" },
  keynote: { bg: "#007CBA", fg: "#FFFFFF" },
  panel: { bg: "#0A2947", fg: "#FFFFFF" },
  break: { bg: "#6B717A", fg: "#FFFFFF" },
  special: { bg: "#CEAC44", fg: "#0A0B11" },
  close: { bg: "#0A0B11", fg: "#FFFFFF" },
};

const ICONS = {
  lunch: IconToolsKitchen2,
  tea: IconCoffee,
  reg: IconClipboardCheck,
  book: IconBook2,
  photo: IconCamera,
  announce: IconSpeakerphone,
  heart: IconHeart,
  volunteers: IconHeartHandshake,
  award: IconAward,
  team: IconUsersPlus,
  interactive: IconHandClick,
  star: IconStar,
  school: IconSchool,
  address: IconMicrophone,
  keynote: IconMicrophone2,
  panel: IconUsersGroup,
  flag: IconFlag,
} satisfies Record<string, Icon>;

function iconKey(s: Session): keyof typeof ICONS {
  const id = s.id;
  if (id.includes("lunch")) return "lunch";
  if (id.includes("tea")) return "tea";
  if (id.endsWith("reg")) return "reg";
  if (id.includes("book")) return "book";
  if (id.includes("photo")) return "photo";
  if (id.includes("2028")) return "announce";
  if (id.includes("cond")) return "heart";
  if (id.includes("vol")) return "volunteers";
  if (id.includes("fac")) return "award";
  if (id.includes("mgmt")) return "team";
  if (id.includes("interactive")) return "interactive";
  if (id.includes("sponsor")) return "star";
  if (id.includes("u25")) return "school";
  switch (s.type) {
    case "welcome":
      return "address";
    case "keynote":
      return "keynote";
    case "panel":
      return "panel";
    case "close":
      return "flag";
    default:
      return "star";
  }
}

function download(name: string, ics: string) {
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

function matchesFilter(s: Session, f: Filter) {
  if (f === "all") return true;
  if (f === "keynote") return s.type === "keynote";
  if (f === "breaks") return s.type === "break";
  return s.type === "panel" || s.type === "special";
}

/* ------------------------------ pieces ------------------------------ */

/** Rectangular (3:2) flag, shown whole, never cropped into a circle. */
function Flag({ country, w = 28 }: { country?: string; w?: number }) {
  const src = country ? FLAGS[country] : undefined;
  if (!src || !country) return null;
  const h = Math.round((w * 2) / 3);
  return (
    <span
      title={country}
      className="relative inline-block shrink-0 overflow-hidden bg-white"
      style={{ width: w, height: h, borderRadius: 3, boxShadow: "0 0 0 1px rgba(10,11,17,0.16), 0 1px 2px rgba(10,11,17,0.12)" }}
    >
      <Image src={src} alt={`${country} flag`} fill sizes={`${w}px`} className="object-cover" />
    </span>
  );
}

function Avatar({ person, dark }: { person: Person; dark?: boolean }) {
  return (
    <span
      className="relative inline-block shrink-0 overflow-hidden rounded-full bg-[#E9EAEC]"
      style={{
        width: AVATAR,
        height: AVATAR,
        boxShadow: dark ? "0 0 0 2px rgba(255,255,255,0.35)" : "0 0 0 2px #fff, 0 1px 4px rgba(10,11,17,0.25)",
      }}
    >
      <Image
        src={person.photo ?? PLACEHOLDER}
        alt={person.photo ? person.name : `${person.name} (photo coming soon)`}
        fill
        sizes={`${AVATAR * 2}px`}
        quality={90}
        className="object-cover"
        style={{ objectPosition: "center 18%" }}
      />
    </span>
  );
}

/** Plain right-hand column on each session card: white, one thin divider, nothing else. */
const STUB = { bg: "#FFFFFF", fg: "#0A0B11", chipBg: "#0A0B11", chipFg: "#FFFFFF" } as const;

function dateParts(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const weekday = new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" });
  return { y, m, d, weekday };
}

/** Shared card shell: plain time column | content. Same grid and spacing for every row. */
function Shell({
  s,
  children,
  dark,
  stub,
}: {
  s: Session;
  children: React.ReactNode;
  dark?: boolean;
  stub?: React.ReactNode;
}) {
  const t = fmtClock(sessionStart(s));
  return (
    <div
      className="relative flex flex-col overflow-hidden rounded-2xl md:flex-row"
      style={{
        background: dark ? INK : "#FFFFFF",
        border: `1px solid ${dark ? INK : LINE}`,
        color: dark ? "#fff" : INK,
      }}
    >
      <div className="flex shrink-0 flex-wrap content-start items-baseline gap-x-2 gap-y-3 px-5 pb-1 pt-5 md:w-[168px] md:pb-5 md:pr-4">
        <span className="text-2xl font-semibold leading-none tracking-tight md:text-[28px]" style={{ fontVariantNumeric: "tabular-nums" }}>
          {t.time}
        </span>
        <span className="text-sm font-bold uppercase" style={{ color: dark ? "#E3C770" : MUTED, letterSpacing: "0.1em" }}>
          {t.meridiem}
        </span>
        {s.minutes > 0 && (
          <span
            className="ml-auto inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-sm font-semibold md:ml-0"
            style={{ background: dark ? "rgba(255,255,255,0.14)" : "#EEF0F3", color: dark ? "#fff" : INK }}
          >
            <IconClock size={14} stroke={2} />
            {fmtDuration(s.minutes)}
          </span>
        )}
      </div>
      <div
        className="min-w-0 flex-1 p-5 md:border-l md:pl-6"
        style={{ borderColor: dark ? "rgba(255,255,255,0.14)" : LINE }}
      >
        {children}
      </div>

      {stub && (
        <div
          className="flex shrink-0 flex-row flex-wrap items-center gap-2.5 p-5 md:w-[250px] md:flex-col md:items-stretch md:justify-center md:gap-3 md:border-l md:px-6"
          style={{ borderColor: LINE, color: INK }}
        >
          {stub}
        </div>
      )}
    </div>
  );
}

/** Order inside a speaker block: topic (or expertise when no topic yet) on top, then photo, name and country flag. */
function SpeakerBlock({ p }: { p: Person; big?: boolean }) {
  const heading = p.topic ?? p.role;
  return (
    <div>
      {heading && (
        <div className="mb-4">
          <p className="text-xl font-semibold leading-snug" style={{ color: INK }}>{heading}</p>
          {p.topic && p.topicSub && (
            <p className="mt-1 text-base leading-snug" style={{ color: TEXT2 }}>{p.topicSub}</p>
          )}
        </div>
      )}
      <div className="flex items-center gap-4">
        <Avatar person={p} />
        <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
          <p className="text-lg font-semibold leading-tight tracking-tight" style={{ color: INK }}>{p.name}</p>
          <Flag country={p.country} />
        </div>
      </div>
    </div>
  );
}

/** Rising steam wisps used by the tea cup and the lunch dish. */
function Steam({ x, delay, fast }: { x: number; delay: number; fast: boolean }) {
  const reduce = useReducedMotion();
  return (
    <motion.path
      d={`M${x} 17 C${x - 2.5} 13.5, ${x + 2.5} 11.5, ${x} 8`}
      fill="none"
      stroke="#CEAC44"
      strokeWidth={1.7}
      strokeLinecap="round"
      initial={{ opacity: 0, y: 2 }}
      animate={reduce ? { opacity: 0.7, y: 0 } : { opacity: [0, 1, 0], y: [3, -4, -9] }}
      transition={reduce ? undefined : { duration: fast ? 1.1 : 2.2, repeat: Infinity, delay, ease: "easeOut" }}
    />
  );
}

function TeaCup({ fast }: { fast: boolean }) {
  return (
    <svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="#0A2947" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <g transform="translate(0,6)">
        <Steam x={17} delay={0} fast={fast} />
        <Steam x={24} delay={0.5} fast={fast} />
        <Steam x={31} delay={1} fast={fast} />
      </g>
      <path d="M10 24h24v6a10 10 0 0 1-10 10 10 10 0 0 1-10-10z" fill="#FFF4D6" />
      <path d="M34 26h3a4 4 0 0 1 0 8h-4" />
      <path d="M8 43h28" />
    </svg>
  );
}

function LunchDish({ fast }: { fast: boolean }) {
  return (
    <svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="#0A2947" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <g transform="translate(0,2)">
        <Steam x={17} delay={0} fast={fast} />
        <Steam x={24} delay={0.5} fast={fast} />
        <Steam x={31} delay={1} fast={fast} />
      </g>
      <path d="M8 36a16 16 0 0 1 32 0z" fill="#FFF4D6" />
      <path d="M24 20v-2" />
      <path d="M5 40h38" />
    </svg>
  );
}

/** Registration, tea and lunch: simple rows. Tea and lunch have an animated icon (steam) that speeds up on hover. */
function QuietRow({ s }: { s: Session }) {
  const [hover, setHover] = useState(false);
  const Ico = ICONS[iconKey(s)];
  const isTea = s.id.includes("tea");
  const isLunch = s.id.includes("lunch");
  const a = fmtClock(sessionStart(s));
  const b = fmtClock(sessionEnd(s));

  return (
    <motion.div
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
      whileHover={isTea || isLunch ? { y: -2 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
    >
      <Shell s={s}>
        <div className="flex items-center gap-4">
          <motion.span
            animate={hover ? { scale: 1.1, rotate: -4 } : { scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 14 }}
            className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full"
            style={
              isTea || isLunch
                ? { background: "linear-gradient(145deg,#FFF9E6,#F7E4A6)", boxShadow: "inset 0 0 0 1.5px rgba(206,172,68,0.6)" }
                : { background: "#EEF0F3", color: INK }
            }
          >
            {isTea ? <TeaCup fast={hover} /> : isLunch ? <LunchDish fast={hover} /> : <Ico size={26} stroke={1.8} />}
          </motion.span>
          <div className="min-w-0">
            <p className="text-xl font-semibold leading-tight" style={{ color: INK }}>{s.title}</p>
            <p className="mt-1 text-base font-medium" style={{ color: TEXT2 }}>
              {a.time} {a.meridiem} – {b.time} {b.meridiem}
            </p>
          </div>
        </div>
      </Shell>
    </motion.div>
  );
}

function CalendarButton({ onClick }: { onClick: () => void }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-bold transition-colors duration-200"
      style={
        hover
          ? { background: "#0A2947", color: "#FFFFFF", boxShadow: "inset 0 0 0 1.5px #0A2947" }
          : { background: "#FFFFFF", color: "#0A2947", boxShadow: "inset 0 0 0 1.5px #0A2947" }
      }
    >
      <IconCalendarPlus size={16} stroke={2} />
      Add to calendar
    </button>
  );
}

function matchesQuery(s: Session, q: string) {
  if (!q) return true;
  const people = [...(s.speakerIds ?? []), ...(s.panelistIds ?? [])].map((id) => PEOPLE[id]).filter(Boolean);
  const hay = [
    s.title,
    s.tag,
    s.speakerLabel,
    ...people.flatMap((p) => [p.name, p.role, p.country, p.topic, p.topicSub]),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((w) => hay.includes(w));
}

function SessionRow({ day, s }: { day: Day; s: Session }) {
  const Ico = ICONS[iconKey(s)];
  const people = (s.speakerIds ?? []).map((id) => PEOPLE[id]).filter(Boolean);
  const panelists = (s.panelistIds ?? []).map((id) => PEOPLE[id]).filter(Boolean);
  const isKeynote = s.type === "keynote";
  const end = fmtClock(sessionEnd(s));
  const kind = STUB;

  let body: React.ReactNode;

  if (s.type === "break" || s.type === "registration") {
    body = <QuietRow s={s} />;
  } else if (s.type === "close") {
    body = (
      <Shell s={s} dark>
        <div className="flex items-center gap-4">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full" style={{ background: "rgba(227,199,112,0.18)", color: "#E3C770" }}>
            <Ico size={22} stroke={1.8} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase" style={{ color: "#E3C770", letterSpacing: "0.14em" }}>{s.tag ?? "Wrap-up"}</p>
            <h3 className="mt-0.5 text-xl font-semibold tracking-tight">{s.title}</h3>
          </div>
          {people.map((p) => (
            <div key={p.id} className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-base font-semibold">{p.name}</p>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.75)" }}>{p.role}</p>
              </div>
              <Avatar person={p} dark />
            </div>
          ))}
        </div>
      </Shell>
    );
  } else {
    const stub = (
      <>
        {isKeynote && (
          <span
            className="inline-flex w-fit items-center rounded-full px-3 py-1.5 text-xs font-bold uppercase leading-none"
            style={{ background: kind.chipBg, color: kind.chipFg, letterSpacing: "0.1em" }}
          >
            Keynote
          </span>
        )}
        {s.tag && s.tag !== s.speakerLabel && (
          <span className="text-sm font-bold uppercase" style={{ letterSpacing: "0.08em" }}>{s.tag}</span>
        )}
        <span
          className="inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-bold"
          style={{ background: "#EEF0F3", color: kind.fg }}
        >
          <IconClock size={15} stroke={2} />
          Ends {end.time} {end.meridiem}
        </span>
        <CalendarButton onClick={() => download(`pss-2027-${s.id}.ics`, buildSessionIcs(day, s))} />
      </>
    );

    body = (
      <Shell s={s} stub={stub}>
        {isKeynote && people.length ? (
          <div className="flex flex-col gap-4">
            {people.map((p) => <SpeakerBlock key={p.id} p={p} big />)}
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3.5">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl" style={{ background: CHIP[s.type].bg, color: CHIP[s.type].fg }}>
                <Ico size={24} stroke={1.8} />
              </span>
              <h3 className="text-xl font-semibold leading-snug tracking-tight" style={{ color: INK }}>
                {isKeynote && s.speakerLabel ? s.speakerLabel : s.title}
              </h3>
            </div>
            {people.length > 0 && (
              <div className="mt-4 flex flex-col gap-4">
                {people.map((p) => <SpeakerBlock key={p.id} p={p} big={false} />)}
              </div>
            )}
          </>
        )}

        {panelists.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-2">
            {panelists.map((p) => (
              <div key={p.id} className="flex items-center gap-5 rounded-2xl px-5 py-4" style={{ background: "#F5F6F8", boxShadow: "inset 0 0 0 1px rgba(10,11,17,0.06)" }}>
                <Avatar person={p} />
                <div className="min-w-0">
                  <p className="text-lg font-semibold leading-snug" style={{ color: INK }}>{p.name}</p>
                  {p.role && <p className="mt-1 text-[15px] leading-snug" style={{ color: TEXT2 }}>{p.role}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </Shell>
    );
  }

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
    >
      {body}
    </motion.li>
  );
}

/* ------------------------------- main ------------------------------- */

export default function AgendaTimeline() {
  const [dayId, setDayId] = useState<Day["id"]>("day1");
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const q = query.trim();
  const searching = q.length > 0;
  const day = DAYS.find((d) => d.id === dayId)!;

  const groups = useMemo(() => {
    const days = searching ? DAYS : [day];
    return days
      .map((d) => ({
        day: d,
        list: d.sessions.filter((s) => matchesFilter(s, filter) && matchesQuery(s, q)),
      }))
      .filter((g) => g.list.length > 0);
  }, [day, filter, q, searching]);

  const total = groups.reduce((n, g) => n + g.list.length, 0);

  const counts = useMemo(
    () => ({
      all: day.sessions.length,
      keynote: day.sessions.filter((s) => matchesFilter(s, "keynote")).length,
      other: day.sessions.filter((s) => matchesFilter(s, "other")).length,
      breaks: day.sessions.filter((s) => matchesFilter(s, "breaks")).length,
    }),
    [day],
  );

  return (
    <section className="w-full bg-white">
      {/* controls: day tabs | search | filters */}
      <div className="agenda-sticky w-full bg-white/95 backdrop-blur-xl" style={{ borderBottom: `1px solid ${LINE}` }}>
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-3 px-4 py-3 md:px-6 xl:flex-row xl:items-center xl:gap-5">
          <div
            role="tablist"
            aria-label="Summit day"
            className={cn("grid shrink-0 grid-cols-2 gap-1 rounded-full p-1 xl:w-[360px]", searching && "opacity-50")}
            style={{ background: "#E4EEF4" }}
          >
            {DAYS.map((d) => {
              const active = d.id === dayId;
              return (
                <button
                  key={d.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setDayId(d.id);
                    setQuery("");
                  }}
                  className="relative rounded-full px-4 py-2 text-center outline-none focus-visible:ring-2 focus-visible:ring-[#007CBA]"
                >
                  {active && !searching && (
                    <motion.span
                      layoutId="day-pill"
                      className="absolute inset-0 rounded-full"
                      style={{ background: "linear-gradient(135deg,#0A2947,#007CBA)", boxShadow: "0 6px 16px rgba(0,124,186,0.35)" }}
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative block text-base font-semibold leading-tight" style={{ color: active && !searching ? "#FFFFFF" : INK }}>
                    {d.label}
                  </span>
                  <span className="relative block text-sm font-semibold leading-tight" style={{ color: active && !searching ? "#F5E2A3" : TEXT2 }}>
                    {d.dateLabel}
                  </span>
                </button>
              );
            })}
          </div>

          <label className="relative block min-w-0 flex-1">
            <span className="sr-only">Search the agenda</span>
            <IconSearch size={20} stroke={1.9} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" style={{ color: MUTED }} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search speakers, sessions or countries"
              className="h-12 w-full rounded-full border bg-white pl-12 pr-12 text-base outline-none transition-shadow placeholder:text-[#7A8089] focus:border-[#007CBA] focus:shadow-[0_0_0_3px_rgba(0,124,186,0.18)]"
              style={{ borderColor: LINE, color: INK }}
            />
            {searching && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full hover:bg-black/5"
                style={{ color: TEXT2 }}
              >
                <IconX size={18} />
              </button>
            )}
          </label>

          <div className="no-scrollbar -mx-3 -my-4 flex max-w-full shrink-0 items-center gap-2 overflow-x-auto px-3 py-4">
            {FILTERS.map((f) => {
              const on = filter === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  aria-pressed={on}
                  className="flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition-all hover:-translate-y-0.5"
                  style={
                    on
                      ? { background: "#CEAC44", color: INK, boxShadow: "0 6px 16px rgba(206,172,68,0.45)" }
                      : { background: "#fff", color: INK, boxShadow: "inset 0 0 0 1.5px #0A2947" }
                  }
                >
                  {f.label}
                  {!searching && (
                    <span className="rounded-full px-2 py-0.5 text-xs" style={{ background: on ? "rgba(10,11,17,0.15)" : "#E4EEF4", color: INK }}>
                      {counts[f.id]}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* timeline */}
      <div className="mx-auto w-full max-w-[1440px] px-4 pb-20 pt-8 md:px-6 md:pt-10">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl" style={{ color: INK }}>
                {searching ? `Results for “${q}”` : day.label}
              </h2>
              <p className="mt-1 text-base" style={{ color: TEXT2 }}>
                {searching
                  ? `${total} ${total === 1 ? "session" : "sessions"} across both days`
                  : `${dateParts(day.date).weekday}, ${day.dateLabel} · New Delhi · times in IST`}
              </p>
            </div>
          </div>
          {!searching && (
            <button
              onClick={() => download(`pss-2027-${day.id}.ics`, buildIcs(day))}
              className="inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-xl px-5 text-sm font-bold transition hover:brightness-110 sm:self-auto"
              style={{ background: "#0A2947", color: "#fff" }}
            >
              <IconDownload size={18} stroke={2} />
              Add {day.label} to calendar
            </button>
          )}
        </div>

        {total === 0 ? (
          <div className="rounded-2xl border px-6 py-16 text-center" style={{ borderColor: LINE }}>
            <p className="text-xl font-semibold" style={{ color: INK }}>No sessions found</p>
            <p className="mt-2 text-base" style={{ color: TEXT2 }}>Try a speaker name, a country, or a word like “keynote” or “panel”.</p>
            <button
              onClick={() => {
                setQuery("");
                setFilter("all");
              }}
              className="mt-5 inline-flex h-11 items-center rounded-xl px-5 text-sm font-semibold"
              style={{ background: INK, color: "#fff" }}
            >
              Clear search
            </button>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={`${dayId}-${filter}-${searching ? q : "browse"}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="flex flex-col gap-8"
            >
              {groups.map((g) => (
                <div key={g.day.id}>
                  {searching && (
                    <h3 className="mb-3 text-sm font-semibold uppercase" style={{ color: MUTED, letterSpacing: "0.12em" }}>
                      {g.day.label} · {g.day.dateLabel}
                    </h3>
                  )}
                  <ol className="flex list-none flex-col gap-3">
                    {g.list.map((s) => (
                      <SessionRow key={s.id} day={g.day} s={s} />
                    ))}
                  </ol>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        )}
        <p className="mt-8 text-center text-sm" style={{ color: MUTED }}>The programme is subject to change.</p>
      </div>
    </section>
  );
}

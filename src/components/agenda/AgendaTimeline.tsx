"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  IconAward,
  IconBook2,
  IconCamera,
  IconArrowUpRight,
  IconClock,
  IconCoffee,
  IconFlag,
  IconHeart,
  IconHeartHandshake,
  IconFlame,
  IconMusic,
  IconPresentation,
  IconUsers,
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
} from "@tabler/icons-react";
import {
  DAYS,
  FLAGS,
  PEOPLE,
  buildIcs,
  buildSessionIcs,
  PROFILE_ID,
  dayEvent,
  sessionEvent,
  fmtClock,
  fmtDuration,
  sessionEnd,
  sessionStart,
  type Day,
  type Person,
  type Session,
  type SessionType,
} from "@/src/data/agenda";
import CalendarMenu from "./CalendarMenu";
import SpeakerModal from "../speakers/SpeakerModal";
import { SPEAKERS_DATA } from "../speakers/SpeakersList";

type Icon = typeof IconMicrophone;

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
  section: { bg: "#0A0B11", fg: "#FFFFFF" },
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
  lamp: IconFlame,
  music: IconMusic,
  talk: IconPresentation,
  meet: IconUsers,
} satisfies Record<string, Icon>;

function iconKey(s: Session): keyof typeof ICONS {
  const id = s.id;
  if (id.includes("lunch")) return "lunch";
  if (id.includes("g-intro")) return "lamp";
  if (id.includes("raksha")) return "music";
  if (id.includes("g-talk")) return "talk";
  if (id.includes("g-awards")) return "award";
  if (id.includes("g-meet") || id.includes("activity")) return "meet";
  if (id.includes("g-dinner")) return "lunch";
  if (id.includes("leadership")) return "team";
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
}: {
  s: Session;
  children: React.ReactNode;
  dark?: boolean;
}) {
  const t = fmtClock(sessionStart(s));
  return (
    <div
      className="relative flex flex-col rounded-2xl md:flex-row"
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

    </div>
  );
}

/** Order inside a speaker block: topic (or expertise when no topic yet) on top, then photo, name and country flag. */
function SpeakerBlock({ p, onOpen }: { p: Person; big?: boolean; onOpen?: () => void }) {
  // Only the talk topic shows here. Expertise belongs in the profile pop-up.
  const heading = p.topic;
  const who = (
    <>
      <Avatar person={p} />
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <p className="text-lg font-semibold leading-tight tracking-tight group-hover:underline" style={{ color: INK }}>{p.name}</p>
          <Flag country={p.country} />
        </div>
        {onOpen && (
          <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold" style={{ color: "#005B87" }}>
            View profile
            <IconArrowUpRight size={15} stroke={2.2} />
          </span>
        )}
      </div>
    </>
  );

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
      {onOpen ? (
        <button
          type="button"
          onClick={onOpen}
          aria-label={`View ${p.name} profile`}
          className="group flex items-center gap-4 rounded-2xl text-left outline-none focus-visible:ring-2 focus-visible:ring-[#007CBA]"
        >
          {who}
        </button>
      ) : (
        <div className="flex items-center gap-4">{who}</div>
      )}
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

function SessionRow({ day, s, onOpenProfile }: { day: Day; s: Session; onOpenProfile: (personId: string) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const Ico = ICONS[iconKey(s)];
  const people = (s.speakerIds ?? []).map((id) => PEOPLE[id]).filter(Boolean);
  const panelists = (s.panelistIds ?? []).map((id) => PEOPLE[id]).filter(Boolean);
  const isKeynote = s.type === "keynote";

  if (s.type === "section") {
    return (
      <li className="flex flex-col items-center pb-3 pt-12 text-center md:pt-16">
        <h3 className="text-2xl font-semibold tracking-tight md:text-3xl" style={{ color: INK }}>{s.title}</h3>
        <div className="mt-4 flex items-center gap-2" aria-hidden="true">
          <span className="h-[3px] w-12 rounded-full" style={{ background: "#CEAC44" }} />
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: "#00A6E8" }} />
        </div>
      </li>
    );
  }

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
            {s.tag && <p className="text-xs font-semibold uppercase" style={{ color: "#E3C770", letterSpacing: "0.14em" }}>{s.tag}</p>}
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
    body = (
      <Shell s={s}>
        {isKeynote && (
          <span
            className="mb-4 inline-flex w-fit items-center rounded-full px-3 py-1.5 text-xs font-bold uppercase leading-none"
            style={{ background: "#0A0B11", color: "#FFFFFF", letterSpacing: "0.1em" }}
          >
            Keynote
          </span>
        )}

        {isKeynote && people.length ? (
          <div className="flex flex-col gap-4">
            {people.map((p) => <SpeakerBlock key={p.id} p={p} big onOpen={PROFILE_ID[p.id] ? () => onOpenProfile(p.id) : undefined} />)}
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3.5">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl" style={{ background: CHIP[s.type].bg, color: CHIP[s.type].fg }}>
                <Ico size={24} stroke={1.8} />
              </span>
              <div className="min-w-0">
                <h3 className="text-xl font-semibold leading-snug tracking-tight" style={{ color: INK }}>
                  {isKeynote && s.speakerLabel ? s.speakerLabel : s.title}
                </h3>
                {s.tag && s.tag !== s.speakerLabel && (
                  <p className="mt-0.5 text-base font-semibold" style={{ color: TEXT2 }}>{s.tag}</p>
                )}
              </div>
            </div>
            {people.length > 0 && (
              <div className="mt-4 flex flex-col gap-4">
                {people.map((p) => <SpeakerBlock key={p.id} p={p} big={false} onOpen={PROFILE_ID[p.id] ? () => onOpenProfile(p.id) : undefined} />)}
              </div>
            )}
          </>
        )}

        {panelists.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-2">
            {panelists.map((p) => (
              <div key={p.id} className="rounded-2xl px-5 py-4" style={{ background: "#F5F6F8", boxShadow: "inset 0 0 0 1px rgba(10,11,17,0.06)" }}>
                <p className="text-lg font-semibold leading-snug" style={{ color: INK }}>{p.name}</p>
                {p.role && <p className="mt-1 text-[15px] leading-snug" style={{ color: TEXT2 }}>{p.role}</p>}
              </div>
            ))}
          </div>
        )}

        {s.hostId && PEOPLE[s.hostId] && (
          <div className="mt-6">
            <p className="mb-3 text-sm font-bold uppercase" style={{ color: MUTED, letterSpacing: "0.12em" }}>Host</p>
            <SpeakerBlock p={PEOPLE[s.hostId]} />
          </div>
        )}

        <div className="mt-5">
          <CalendarMenu
            variant="icon"
            event={sessionEvent(day, s)}
            icsName={`pss-2027-${s.id}.ics`}
            icsContent={buildSessionIcs(day, s)}
            onOpenChange={setMenuOpen}
          />
        </div>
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
      className="relative"
      style={{ zIndex: menuOpen ? 30 : undefined }}
    >
      {body}
    </motion.li>
  );
}

/* ------------------------------- main ------------------------------- */

export default function AgendaTimeline() {
  const [dayId, setDayId] = useState<Day["id"]>("day1");
  const [profileId, setProfileId] = useState<string | null>(null);
  const day = DAYS.find((d) => d.id === dayId)!;
  const profile = SPEAKERS_DATA.find((sp) => sp.id === (profileId ? PROFILE_ID[profileId] : ""));

  return (
    <section className="w-full bg-white">
      {/* day tabs, centred */}
      <div className="agenda-sticky w-full bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[1200px] justify-center px-4 py-3 md:px-6">
          <div
            role="tablist"
            aria-label="Summit day"
            className="grid w-full max-w-[420px] grid-cols-2 gap-1 rounded-full p-1"
            style={{ background: "#E4EEF4" }}
          >
            {DAYS.map((d) => {
              const active = d.id === dayId;
              return (
                <button
                  key={d.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setDayId(d.id)}
                  className="relative rounded-full px-4 py-2 text-center outline-none focus-visible:ring-2 focus-visible:ring-[#007CBA]"
                >
                  {active && (
                    <motion.span
                      layoutId="day-pill"
                      className="absolute inset-0 rounded-full"
                      style={{ background: "linear-gradient(135deg,#0A2947,#007CBA)", boxShadow: "0 6px 16px rgba(0,124,186,0.35)" }}
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative block text-base font-semibold leading-tight" style={{ color: active ? "#FFFFFF" : INK }}>
                    {d.label}
                  </span>
                  <span className="relative block text-sm font-semibold leading-tight" style={{ color: active ? "#F5E2A3" : TEXT2 }}>
                    {d.dateLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* timeline */}
      <div className="mx-auto w-full max-w-[1200px] px-4 pb-20 pt-8 md:px-6 md:pt-10">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl" style={{ color: INK }}>
              {day.label}
            </h2>
            <p className="mt-1 text-base" style={{ color: TEXT2 }}>
              {`${dateParts(day.date).weekday}, ${day.dateLabel} · New Delhi · times in IST`}
            </p>
          </div>
          <CalendarMenu
            variant="button"
            align="right"
            label={`Add ${day.label} to calendar`}
            event={dayEvent(day)}
            icsName={`pss-2027-${day.id}.ics`}
            icsContent={buildIcs(day)}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.ol
            key={dayId}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="flex list-none flex-col gap-3"
          >
            {day.sessions.map((s) => (
              <SessionRow key={s.id} day={day} s={s} onOpenProfile={setProfileId} />
            ))}
          </motion.ol>
        </AnimatePresence>
      </div>

      <SpeakerModal isOpen={!!profile} onClose={() => setProfileId(null)} speaker={profile ?? null} />
    </section>
  );
}

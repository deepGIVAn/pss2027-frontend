"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  IconBrandApple,
  IconBrandGoogle,
  IconBrandOffice,
  IconCalendarPlus,
  IconChevronDown,
  IconDownload,
  IconExternalLink,
} from "@tabler/icons-react";
import { calendarLinks, type CalendarEvent } from "@/src/data/agenda";

const INK = "#0A0B11";
const NAVY = "#0A2947";
const LINE = "rgba(10,11,17,0.12)";

/** True on touch screens, where there is no hover, so the label is always shown. */
function subscribeHover(cb: () => void) {
  const m = window.matchMedia("(hover: none)");
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}

function downloadIcs(name: string, ics: string) {
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

/** Small coloured badge that stands in for a provider logo. */
function Badge({ bg, fg, children }: { bg: string; fg: string; children: React.ReactNode }) {
  return (
    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ background: bg, color: fg }}>
      {children}
    </span>
  );
}

type Props = {
  event: CalendarEvent;
  /** File name and content used by the Apple / iCal option */
  icsName: string;
  icsContent: string;
  /** "icon": round icon that expands on hover. "button": full button with a label. */
  variant: "icon" | "button";
  label?: string;
  align?: "left" | "right";
  onOpenChange?: (open: boolean) => void;
};

export default function CalendarMenu({ event, icsName, icsContent, variant, label = "Add to calendar", align = "left", onOpenChange }: Props) {
  const [open, setOpenState] = useState(false);
  const [hover, setHover] = useState(false);
  const touch = useSyncExternalStore(subscribeHover, () => window.matchMedia("(hover: none)").matches, () => false);
  const ref = useRef<HTMLDivElement>(null);
  const links = calendarLinks(event);

  const setOpen = (v: boolean) => {
    setOpenState(v);
    onOpenChange?.(v);
  };

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpenState(false);
        onOpenChange?.(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenState(false);
        onOpenChange?.(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onOpenChange]);

  const expanded = hover || open || touch;
  const item =
    "flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-colors hover:bg-[#F1F4F7] focus-visible:bg-[#F1F4F7] focus-visible:outline-none";

  return (
    <div ref={ref} className="relative inline-block" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      {variant === "icon" ? (
        <button
          type="button"
          onClick={() => setOpen(!open)}
          onFocus={() => setHover(true)}
          onBlur={() => setHover(false)}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-label={label}
          className="inline-flex h-11 items-center overflow-hidden rounded-full px-3 text-sm font-bold outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[#007CBA]"
          style={
            expanded
              ? { background: NAVY, color: "#FFFFFF", boxShadow: `inset 0 0 0 1.5px ${NAVY}` }
              : { background: "#FFFFFF", color: NAVY, boxShadow: `inset 0 0 0 1.5px ${NAVY}` }
          }
        >
          <IconCalendarPlus size={20} stroke={2} className="shrink-0" />
          <motion.span
            initial={false}
            animate={{ width: expanded ? "auto" : 0, opacity: expanded ? 1 : 0, marginLeft: expanded ? 8 : 0 }}
            transition={{ duration: 0.22, ease: [0.25, 1, 0.5, 1] }}
            className="overflow-hidden whitespace-nowrap"
          >
            {label}
          </motion.span>
          <motion.span
            initial={false}
            animate={{ width: expanded ? 16 : 0, opacity: expanded ? 1 : 0, marginLeft: expanded ? 4 : 0, rotate: open ? 180 : 0 }}
            transition={{ duration: 0.22 }}
            className="inline-flex overflow-hidden"
          >
            <IconChevronDown size={16} stroke={2.2} />
          </motion.span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-haspopup="menu"
          aria-expanded={open}
          className="inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-bold outline-none transition hover:brightness-110 focus-visible:ring-2 focus-visible:ring-[#007CBA]"
          style={{ background: NAVY, color: "#FFFFFF" }}
        >
          <IconCalendarPlus size={18} stroke={2} />
          {label}
          <IconChevronDown size={16} stroke={2.2} className={open ? "rotate-180 transition-transform" : "transition-transform"} />
        </button>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            className={`absolute top-full z-50 mt-2 w-[270px] rounded-2xl bg-white p-2 ${align === "right" ? "right-0 origin-top-right" : "left-0 origin-top-left"}`}
            style={{ boxShadow: "0 20px 50px rgba(10,11,17,0.18)", border: `1px solid ${LINE}`, color: INK }}
          >
            <p className="px-2.5 pb-1.5 pt-1.5 text-xs font-bold uppercase" style={{ color: "#5B616A", letterSpacing: "0.12em" }}>
              Add to calendar
            </p>

            <a role="menuitem" href={links.google} target="_blank" rel="noopener noreferrer" className={item} onClick={() => setOpen(false)}>
              <Badge bg="#E8F0FE" fg="#1A73E8"><IconBrandGoogle size={20} stroke={2} /></Badge>
              <span className="flex-1 text-[15px] font-semibold">Google Calendar</span>
              <IconExternalLink size={16} style={{ color: "#8A9099" }} />
            </a>

            <a role="menuitem" href={links.zoho} target="_blank" rel="noopener noreferrer" className={item} onClick={() => setOpen(false)}>
              <Badge bg="#FDECEC" fg="#D93025"><span className="text-lg font-extrabold leading-none">Z</span></Badge>
              <span className="flex-1 text-[15px] font-semibold">Zoho Calendar</span>
              <IconExternalLink size={16} style={{ color: "#8A9099" }} />
            </a>

            <a role="menuitem" href={links.outlook} target="_blank" rel="noopener noreferrer" className={item} onClick={() => setOpen(false)}>
              <Badge bg="#E3F1FB" fg="#0F6CBD"><IconBrandOffice size={20} stroke={2} /></Badge>
              <span className="flex-1 text-[15px] font-semibold">Outlook</span>
              <IconExternalLink size={16} style={{ color: "#8A9099" }} />
            </a>

            <button
              role="menuitem"
              type="button"
              className={item}
              onClick={() => {
                downloadIcs(icsName, icsContent);
                setOpen(false);
              }}
            >
              <Badge bg="#EEF0F3" fg={INK}><IconBrandApple size={20} stroke={2} /></Badge>
              <span className="flex-1 text-[15px] font-semibold">Apple / iCal</span>
              <IconDownload size={16} style={{ color: "#8A9099" }} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

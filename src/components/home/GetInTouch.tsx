"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Button from "../common/Button";

type Option = { label: string; value: string };

function ChevronDownIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="M5 7.5L10 12.5L15 7.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StyledSelect({
  name,
  placeholder,
  options,
}: {
  name: string;
  placeholder: string;
  options: Option[];
}) {
  const id = useId();
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<string>("");

  const selected = useMemo(
    () => options.find((o) => o.value === value) ?? null,
    [options, value]
  );

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    const onPointerDown = (e: MouseEvent | PointerEvent) => {
      const t = e.target as Node | null;
      if (!t) return;
      if (buttonRef.current?.contains(t)) return;
      if (listRef.current?.contains(t)) return;
      setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const listboxId = `${id}-listbox`;

  return (
    <div className="relative">
      <input type="hidden" name={name} value={value} />

      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={() => setOpen((v) => !v)}
        className="mt-3 w-full bg-transparent text-left outline-none border-b border-white/20 focus-visible:border-[var(--blue-primary)] py-2 transition-colors flex items-center justify-between gap-3"
      >
        <span className={selected ? "text-white/85" : "text-white/40"}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDownIcon
          className={`h-5 w-5 shrink-0 text-white/55 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          ref={listRef}
          id={listboxId}
          role="listbox"
          tabIndex={-1}
          className="absolute z-20 mt-3 w-full rounded-2xl border border-white/10 bg-black/95 backdrop-blur-xl shadow-[0_18px_60px_rgba(0,0,0,0.55)] overflow-hidden"
        >
          <div className="py-2">
            {options.map((opt) => {
              const isActive = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onClick={() => {
                    setValue(opt.value);
                    setOpen(false);
                    buttonRef.current?.focus();
                  }}
                  className={`w-full px-4 py-3 text-left text-sm transition-colors ${
                    isActive
                      ? "bg-white/5 text-white"
                      : "text-white/80 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default function GetInTouch() {
  return (
    <section
      id="inquiry"
      className="w-full bg-[#F5F5F5] text-black py-12 md:py-32"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">
          <div className="max-w-xl text-center lg:text-left mx-auto lg:mx-0">
            <h2 className="mt-5 heading-1 uppercase text-[#0A0B11]">
              Let&apos;s talk.
            </h2>
            <p className="mt-6 text-sm md:text-base leading-7 text-[#0A0B11]">
              Whether you&apos;re interested in sponsoring PSS 2027, applying to
              speak, or simply want to know more — we&apos;d love to hear from
              you. Drop us a line and we&apos;ll get back to you within 48 hours.
            </p>

            <div className="mt-10 flex flex-col gap-6 text-left">
              <div>
                <span className="block text-[16px] tracking-[0.15em] text-black uppercase">
                  Sponsorships / Corporates
                </span>
                <a
                  href="mailto:chair@pss2027.com"
                  className="mt-1 inline-block text-lg font-semibold text-[var(--blue-primary)] hover:brightness-110 transition"
                >
                  chair@pss2027.com
                </a>
              </div>
              <div>
                <span className="block text-[16px] tracking-[0.15em] text-black uppercase">
                  General Inquiries
                </span>
                <a
                  href="mailto:info@pss2027.com"
                  className="mt-1 inline-block text-lg font-semibold text-[var(--blue-primary)] hover:brightness-110 transition"
                >
                  info@pss2027.com
                </a>
              </div>
            </div>
          </div>

          <form
            className="w-full max-w-xl lg:ml-auto bg-[#0A0B11] rounded-[28px] md:rounded-[36px] p-6 sm:p-8 md:p-10 lg:p-12 shadow-[0_20px_50px_rgba(10,41,71,0.15)] border border-[#0A2947]/50"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="space-y-8">
              <div>
                <label className="block text-[12px] tracking-[0.15em] text-white">
                  YOUR NAME
                </label>
                <input
                  className="mt-3 w-full bg-transparent text-white placeholder:text-white/35 outline-none border-b border-white/20 focus:border-[var(--blue-primary)] py-2 transition-colors"
                  placeholder="Full name"
                  autoComplete="name"
                  name="name"
                />
              </div>

              <div>
                <label className="block text-[12px] tracking-[0.15em] text-white">
                  EMAIL ADDRESS
                </label>
                <input
                  className="mt-3 w-full bg-transparent text-white placeholder:text-white/35 outline-none border-b border-white/20 focus:border-[var(--blue-primary)] py-2 transition-colors"
                  placeholder="you@company.com"
                  autoComplete="email"
                  name="email"
                  type="email"
                />
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.22em] text-white">
                  WHAT BRINGS YOU HERE?
                </label>
                <StyledSelect
                  name="reason"
                  placeholder="Select an option"
                  options={[
                    { label: "Sponsorship", value: "sponsorship" },
                    { label: "Speaking", value: "speaking" },
                    { label: "Tickets", value: "tickets" },
                    { label: "General inquiry", value: "general" },
                  ]}
                />
              </div>

              <div>
                <label className="block text-[12px] tracking-[0.15em] text-white">
                  YOUR MESSAGE
                </label>
                <textarea
                  className="mt-3 w-full min-h-28 bg-transparent text-white placeholder:text-white/35 outline-none border-b border-white/20 focus:border-[var(--blue-primary)] py-2 transition-colors resize-none"
                  placeholder="Tell us what you're looking for..."
                  name="message"
                />
              </div>

              <div className="pt-2 flex justify-center lg:justify-start">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  className="px-8 text-[13px] tracking-wide"
                >
                  Send Message
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Button from "../common/Button";
import { submitEnquiry } from "@/src/lib/api";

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
  value,
  onChange,
}: {
  name: string;
  placeholder: string;
  options: Option[];
  value: string;
  onChange: (val: string) => void;
}) {
  const id = useId();
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  const [open, setOpen] = useState(false);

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
        className="mt-3 w-full bg-transparent text-left outline-none border-b border-white/20 focus-visible:border-[#007CBA] focus-visible:shadow-[0_1px_0_0_#007CBA] py-2 transition-all duration-300 flex items-center justify-between gap-3 cursor-pointer"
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
                    onChange(opt.value);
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
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setError("");
    setSuccess("");
    setLoading(true);

    const formData = new FormData(form);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const message = formData.get("message") as string;

    // Client-side validations
    if (!name || !name.trim()) {
      setError("Please enter your name.");
      setLoading(false);
      return;
    }
    if (!email || !email.trim()) {
      setError("Please enter your email address.");
      setLoading(false);
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError("Please enter a valid email address.");
      setLoading(false);
      return;
    }
    if (!reason) {
      setError("Please select what brings you here.");
      setLoading(false);
      return;
    }

    // Map reason to purpose string
    const purposeOption = [
      { label: "Sponsorship", value: "sponsorship" },
      { label: "Speaking", value: "speaking" },
      { label: "Tickets", value: "tickets" },
      { label: "General inquiry", value: "general" }
    ].find(opt => opt.value === reason);
    const purpose = purposeOption ? purposeOption.label : "General inquiry";

    try {
      await submitEnquiry({
        name: name.trim(),
        email: email.trim(),
        type: 'contact',
        purpose: purpose,
        message: message ? message.trim() : null
      });

      setSuccess("Thank you! Your inquiry has been submitted successfully.");
      setReason("");
      form.reset();
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Failed to submit enquiry. Please try again.";
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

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
            onSubmit={handleSubmit}
          >
            <div className="space-y-8">
              <div>
                <label className="block text-[12px] tracking-[0.15em] text-white">
                  YOUR NAME
                </label>
                <input
                  className="mt-3 w-full bg-transparent text-white placeholder:text-white/35 outline-none border-b border-white/20 focus:border-[#007CBA] focus:shadow-[0_1px_0_0_#007CBA] py-2 transition-all duration-300"
                  placeholder="Full name"
                  autoComplete="name"
                  name="name"
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-[12px] tracking-[0.15em] text-white">
                  EMAIL ADDRESS
                </label>
                <input
                  className="mt-3 w-full bg-transparent text-white placeholder:text-white/35 outline-none border-b border-white/20 focus:border-[#007CBA] focus:shadow-[0_1px_0_0_#007CBA] py-2 transition-all duration-300"
                  placeholder="you@company.com"
                  autoComplete="email"
                  name="email"
                  type="email"
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.22em] text-white">
                  WHAT BRINGS YOU HERE?
                </label>
                <StyledSelect
                  name="reason"
                  placeholder="Select an option"
                  value={reason}
                  onChange={setReason}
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
                  className="mt-3 w-full min-h-28 bg-transparent text-white placeholder:text-white/35 outline-none border-b border-white/20 focus:border-[#007CBA] focus:shadow-[0_1px_0_0_#007CBA] py-2 transition-all duration-300 resize-none"
                  placeholder="Tell us what you're looking for..."
                  name="message"
                  disabled={loading}
                />
              </div>

              {/* Status Message Display */}
              {(error || success) && (
                <div className="text-sm font-sans animate-hero-fade-in">
                  {error && <p className="text-rose-400 font-medium">{error}</p>}
                  {success && <p className="text-emerald-400 font-medium">{success}</p>}
                </div>
              )}

              <div className="pt-2 flex justify-center lg:justify-start">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  className="px-8 text-[13px] tracking-wide"
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Send Message"}
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

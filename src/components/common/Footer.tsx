"use client";

import Image from "next/image";
import Link from "next/link";

const quickLinks = [
  { label: "Programme", href: "#programme" },
  { label: "Speakers", href: "#speakers" },
  { label: "Venue", href: "#venue" },
  { label: "Sponsors", href: "#sponsors" },
  { label: "Register Interest", href: "#inquiry" },
];

const connectLinks = [
  { label: "Instagram", href: "https://instagram.com/" },
  { label: "LinkedIn", href: "https://linkedin.com/" },
  { label: "Twitter/X", href: "https://x.com/" },
  { label: "YouTube", href: "https://youtube.com/" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-white">
      <div className="mx-auto w-full max-w-[1440px] px-6">
        <div className="pt-18 pb-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-6">
            <div>
              <div className="flex items-center gap-3">
                <Image
                  src="/images/logo.png"
                  alt="PSS 2027"
                  width={120}
                  height={40}
                  className="h-14 w-auto"
                />
              </div>
              <p className="mt-5 text-xs leading-6 tracking-wide text-black/70">
                Professional Speakers Summit
                <br />
                New Delhi, India
              </p>
            </div>

            <div>
              <h3 className="text-xs font-medium tracking-[0.18em] text-black/70">
                QUICK LINKS
              </h3>
              <ul className="mt-5 space-y-2">
                {quickLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-xs text-black/70 hover:text-black transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-medium tracking-[0.18em] text-black/70">
                CONNECT
              </h3>
              <ul className="mt-5 space-y-2">
                {connectLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-black/70 hover:text-black transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="py-7 border-t border-black/10">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between text-xs text-black/50">
            <p>© 2026 Professional Speakers Association of India. All rights reserved.</p>
            <p>Designed with care for speakers who move the world.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

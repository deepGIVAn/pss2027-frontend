import Image from "next/image";
import Link from "next/link";
import { Path } from "@/src/lib/path";

const quickLinks = [
  { label: "About Summit", href: Path.about },
  { label: "Agenda & Programme", href: Path.agenda },
  { label: "Speakers", href: Path.speakers },
  { label: "Book Tickets", href: Path.tickets },
  { label: "Impactful Speaker Award", href: Path.impactfulSpeakerAward },
  { label: "Accommodation Info", href: Path.accommodation },
  { label: "Call for Speakers", href: Path.callForSpeakers },
  { label: "Downloads", href: Path.download },
  { label: "Sponsors", href: Path.sponsors },
  { label: "Delegates", href: Path.delegates },
];

const connectLinks = [
  { label: "Instagram", href: "https://instagram.com/" },
  { label: "LinkedIn", href: "https://linkedin.com/" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-black-primary text-white">
      <div className="mx-auto w-full max-w-[1440px] px-6">
        <div className="pt-18 pb-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-6">
            <div>
              <div className="flex items-center gap-3">
                <Image
                  src="/images/white-logo.png"
                  alt="PSS 2027"
                  width={280}
                  height={140}
                  sizes="160px"
                  className="h-14 w-auto object-contain"
                />
              </div>
              <p className="mt-5 text-xs leading-6 tracking-wide text-white/70">
                Professional Speakers Summit
                <br />
                New Delhi, India
              </p>
            </div>

            <div>
              <h3 className="text-xs font-medium tracking-[0.18em] text-white/70">
                QUICK LINKS
              </h3>
              <ul className="mt-5 space-y-2">
                {quickLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-xs text-white/70 hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-medium tracking-[0.18em] text-white/70">
                CONNECT
              </h3>
              <ul className="mt-5 space-y-2">
                {connectLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-white/70 hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="py-7 border-t border-white/10">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-center text-xs text-white/50">
            <p>© 2026 Professional Speakers Association of India. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

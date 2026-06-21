import Link from "next/link";

// function SponsorTile({ label }: { label: string }) {
//   return (
//     <div className="h-18 w-full rounded-xl border border-black/10 bg-white flex items-center justify-center">
//       <span className="text-xs text-black/45">{label}</span>
//     </div>
//   );
// }

export default function Sponsors() {
  return (
    <section id="sponsors" className="w-full bg-[#F5F5F5] text-black">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-20 md:py-28">
        <div className="text-center">
          <h2 className="heading-1 uppercase">
            With the support of industry leaders
          </h2>
        </div>

        <div className="mt-14 flex flex-col items-center gap-10">
          <p className="text-[22px] text-black/60 font-medium tracking-wide text-center">
            Sponsors To Be Announced
          </p>

          <div className="pt-2">
            <a
              href="#inquiry"
              className="group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-blue-primary text-white hover:brightness-95 focus-visible:ring-[var(--blue-primary)] h-10 px-10 text-[13px] font-normal uppercase"
            >
              <span className="relative inline-flex overflow-hidden">
                <span className="translate-y-0 skew-y-0 transition ease-in-out duration-500 group-hover:translate-y-[-200%] group-hover:skew-y-6">
                  Become a Sponsor
                </span>
                <span className="absolute translate-y-[200%] skew-y-6 transition ease-in-out duration-500 group-hover:translate-y-0 group-hover:skew-y-0">
                  Become a Sponsor
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}


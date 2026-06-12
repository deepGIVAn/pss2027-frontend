"use client";

import Button from "../common/Button";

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
            <Button
              variant="primary"
              size="md"
              className="px-10 text-[13px] font-normal"
              onClick={() => {
                const el = document.querySelector("#inquiry");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Become a Sponsor
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

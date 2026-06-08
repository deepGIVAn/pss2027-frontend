"use client";

import Button from "../common/Button";

function SponsorTile({ label }: { label: string }) {
  return (
    <div className="h-18 w-full rounded-xl border border-black/10 bg-white flex items-center justify-center">
      <span className="text-xs text-black/45">{label}</span>
    </div>
  );
}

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

          {/* Hidden for now:
          <div className="w-full max-w-[600px] text-center">
            <p className="text-[18px] tracking-[0.26em] text-black/85">
              KNOWLEDGE PARTNER
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <div className="h-22 flex items-center justify-center"><img src="https://in-previewenginepublic.nimbuspop.com/image/BACKSTAGE/2859000007236065?cli-msg=eyJtb2R1bGUiOiJFdmVudEltYWdlUmVzb3VyY2UiLCJ0eXBlIjowLCJwb3J0YWxJZCI6IjYwMDA2NTk2MzY1Iiwic3ViUmVzb3VyY2VJZCI6IjYwMDA2NTk2MzY1IiwiaWQiOiIyODU5MDAwMDA3MjM2MDY1In0=" alt="" className="max-h-22 w-auto max-w-[160px] mx-auto" /></div>
                <p className="text-xs text-black/65 mt-1">Prismatic Image Consulting</p>
              </div>
              <div>
                <div className="h-22 flex items-center justify-center"><img src="https://in-previewenginepublic.nimbuspop.com/image/BACKSTAGE/2859000007236083?cli-msg=eyJtb2R1bGUiOiJFdmVudEltYWdlUmVzb3VyY2UiLCJ0eXBlIjowLCJwb3J0YWxJZCI6IjYwMDA2NTk2MzY1Iiwic3ViUmVzb3VyY2VJZCI6IjYwMDA2NTk2MzY1IiwiaWQiOiIyODU5MDAwMDA3MjM2MDgzIn0=" alt="" className="max-h-22 w-auto max-w-[160px] mx-auto" /></div>
                <p className="text-xs text-black/65 mt-1">25X ACADEMY</p>
              </div>
            </div>
          </div>

          <div className="mt-6 w-full max-w-[600px] text-center">
            <p className="text-[18px] tracking-[0.26em] text-black/85">
              ENGAGEMENT PARTNER
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
                <div className="h-22 flex items-center justify-center"><img src="https://in-previewenginepublic.nimbuspop.com/image/BACKSTAGE/2859000007089387?cli-msg=eyJtb2R1bGUiOiJFdmVudEltYWdlUmVzb3VyY2UiLCJ0eXBlIjowLCJwb3J0YWxJZCI6IjYwMDA2NTk2MzY1Iiwic3ViUmVzb3VyY2VJZCI6IjYwMDA2NTk2MzY1IiwiaWQiOiIyODU5MDAwMDA3MDg5Mzg3In0=" alt="" className="max-h-22 w-auto max-w-[160px] mx-auto" /></div>
                <p className="text-xs text-black/65 mt-4">The Productive Mindset</p>
              </div>
              <div>
                <div className="h-22 flex items-center justify-center"><img src="https://in-previewenginepublic.nimbuspop.com/image/BACKSTAGE/2859000007226022?cli-msg=eyJtb2R1bGUiOiJFdmVudEltYWdlUmVzb3VyY2UiLCJ0eXBlIjowLCJwb3J0YWxJZCI6IjYwMDA2NTk2MzY1Iiwic3ViUmVzb3VyY2VJZCI6IjYwMDA2NTk2MzY1IiwiaWQiOiIyODU5MDAwMDA3MjI2MDIyIn0=" alt="" className="max-h-22 w-auto max-w-[160px] mx-auto" /></div>
                <p className="text-xs text-black/65 mt-4">Kropperz Consultants</p>
              </div>
            </div>
          </div>
          */}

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

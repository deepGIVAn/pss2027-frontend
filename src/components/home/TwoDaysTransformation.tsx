export default function TwoDaysTransformation() {
  const day1 = [
    { time: "08:00", title: "Registration & Welcome Coffee", tag: "SOCIAL" },
    { time: "09:30", title: "Opening Keynote: The Future of Professional Speaking", tag: "KEYNOTE" },
    { time: "10:30", title: "Breakout Masterclass Session 1", tag: "WORKSHOP" },
    { time: "12:30", title: "Networking Lunch", tag: "SOCIAL" },
    { time: "14:00", title: "Panel: Building a Global Speaking Career", tag: "PANEL" },
    { time: "15:30", title: "Industry Insights: Corporate Speaking Trends", tag: "INSIGHT" },
    { time: "17:00", title: "Book Launch & Author Meet", tag: "SOCIAL" },
    { time: "18:30", title: "Welcome Reception", tag: "SOCIAL" },
  ];

  const day2 = [
    { time: "08:00", title: "Morning Yoga & Networking", tag: "SOCIAL" },
    { time: "09:30", title: "Keynote: The Art of Commanding the Stage", tag: "KEYNOTE" },
    { time: "10:30", title: "Breakout Masterclass Session 2", tag: "WORKSHOP" },
    { time: "12:30", title: "Gala Lunch", tag: "SOCIAL" },
    { time: "14:00", title: "Awards Ceremony: Speaker of the Year", tag: "HIGHLIGHT" },
    { time: "15:30", title: "Panel: AI & The Future of Keynotes", tag: "PANEL" },
    { time: "17:00", title: "Closing Keynote: Leave Them Changed", tag: "KEYNOTE" },
    { time: "18:30", title: "Afterparty & Celebrations", tag: "HIGHLIGHT" },
  ];

  const tagClass = (tag: string) => {
    switch (tag) {
      case "KEYNOTE":
        return "bg-blue-primary/10 text-blue-primary border-blue-primary/20";
      case "WORKSHOP":
        return "bg-emerald-500/10 text-emerald-700 border-emerald-500/20";
      case "PANEL":
        return "bg-violet-500/10 text-violet-700 border-violet-500/20";
      case "INSIGHT":
        return "bg-amber-500/10 text-amber-700 border-amber-500/20";
      case "HIGHLIGHT":
        return "bg-rose-500/10 text-rose-700 border-rose-500/20";
      default:
        return "bg-black/5 text-black/60 border-black/10";
    }
  };

  return (
    <section id="programme" className="w-full bg-[#F6F6F6] text-black">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-20 md:py-28">
        <div className="flex flex-col items-center text-center">
          <div>
            <h2 className="text-xl md:text-5xl font-regular leading-[58px] tracking-tight uppercase">
              Two Days.
              <br />
              One Transformation.
            </h2>
          </div>

          <div className="mt-6">
            <p className=" text-sm leading-6 text-black/90 max-w-2xl mx-auto">
              A carefully curated two-day journey designed to level up every
              aspect of your speaking career.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-3xl bg-white border border-black/10 shadow-[0_20px_60px_rgba(0,0,0,0.06)] overflow-hidden">
            <div className="px-8 py-10 bg-[var(--blue-primary)] text-white">
              <div>
                <p className="text-[11px] tracking-[0.3em] font-medium opacity-80 uppercase">
                  DAY 1
                </p>
                <p className="mt-2 text-2xl font-light tracking-tight uppercase">
                  January 9, 2027
                </p>
              </div>
            </div>

            <div>
              {day1.map((item) => (
                <div
                  key={`${item.time}-${item.title}`}
                  className="px-7 py-4 flex items-center gap-5 border-b border-black/5 last:border-b-0"
                >
                  <span className="w-14 shrink-0 text-[11px] text-black/35 tabular-nums">
                    {item.time}
                  </span>
                  <span className="flex-1 text-[12px] md:text-[13px] text-black/75">
                    {item.title}
                  </span>
                  <span
                    className={`shrink-0 rounded-full border px-3 py-1 text-[10px] tracking-wide ${tagClass(
                      item.tag
                    )}`}
                  >
                    {item.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white border border-black/10 shadow-[0_20px_60px_rgba(0,0,0,0.06)] overflow-hidden">
            <div className="px-8 py-10 bg-[var(--blue-primary)] text-white">
              <div>
                <p className="text-[11px] tracking-[0.3em] font-medium opacity-80 uppercase">
                  DAY 2
                </p>
                <p className="mt-2 text-2xl font-light tracking-tight uppercase">
                  January 10, 2027
                </p>
              </div>
            </div>

            <div>
              {day2.map((item) => (
                <div
                  key={`${item.time}-${item.title}`}
                  className="px-7 py-4 flex items-center gap-5 border-b border-black/5 last:border-b-0"
                >
                  <span className="w-14 shrink-0 text-[11px] text-black/35 tabular-nums">
                    {item.time}
                  </span>
                  <span className="flex-1 text-[12px] md:text-[13px] text-black/75">
                    {item.title}
                  </span>
                  <span
                    className={`shrink-0 rounded-full border px-3 py-1 text-[10px] tracking-wide ${tagClass(
                      item.tag
                    )}`}
                  >
                    {item.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* <p className="mt-10 text-center text-[11px] text-black/35">
          * Programme subject to minor changes. Final schedule will be shared
          with registered delegates.
        </p> */}
      </div>
    </section>
  );
}

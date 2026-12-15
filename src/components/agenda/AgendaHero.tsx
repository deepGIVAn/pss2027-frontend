import Image from "next/image";

export default function AgendaHero() {
  return (
    <section className="relative w-full bg-[#04264a] pt-[88px] md:pt-[104px]">
      <h1 className="sr-only">PSS 2027 Agenda</h1>
      {/* unoptimized: serve the banner file exactly as supplied, no re-encoding */}
      <Image
        src="/images/pss-2027-agenda-banner.webp"
        alt="Professional Speakers Summit 2027, Amplify to Flourish, with featured speakers"
        width={1920}
        height={620}
        priority
        unoptimized
        sizes="100vw"
        className="block h-auto w-full"
      />
    </section>
  );
}

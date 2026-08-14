import Image from "next/image";
import Link from "next/link";
import Button from "../common/Button";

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
          <Link
            href="/sponsors"
            className="group flex flex-col items-center justify-center gap-3 cursor-pointer hover:opacity-85 transition-all"
          >
            <Image
              src="/images/fresh_mint_studios.png"
              alt="FreshMint Studios"
              width={120}
              height={80}
              className="h-auto max-w-full rounded-none object-contain transition-transform group-hover:scale-105"
            />
            <p className="text-xs sm:text-sm font-semibold text-black/60 tracking-wide text-center group-hover:text-black transition-colors">
              FreshMint <br />Studios
            </p>
          </Link>

          <div className="pt-2">
            <Button
              href="#inquiry"
              className="px-10 text-[13px] font-normal uppercase"
            >
              Become a Sponsor
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}


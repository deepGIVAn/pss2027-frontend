"use client";

import React from "react";
import Image from "next/image";
import Button from "../common/Button";
import { IconDownload } from "@tabler/icons-react";

interface SponsorItem {
  id: string;
  name: string;
  description: string;
  logoSrc: string;
  downloadUrl: string;
  downloadLabel: string;
}

const SPONSORS_DATA: SponsorItem[] = [
  {
    id: "freshmint-studios",
    name: "FreshMint Studios",
    description:
      "FreshMint Studios is a premium branding and commercial photography studio.",
    logoSrc: "/images/fresh_mint_studios.png",
    downloadUrl: "/assets/Intro to FM_PC.pdf",
    downloadLabel: "Download Info",
  },
];

export default function SponsorsList() {
  return (
    <section className="w-full text-black py-16 md:py-24 px-4 md:px-6 bg-white">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
        {SPONSORS_DATA.map((sponsor) => (
          <div
            key={sponsor.id}
            className="relative w-full rounded-[24px] overflow-hidden border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.04)] p-8 sm:p-10 flex flex-col items-center text-center gap-6 bg-white"
          >
            {/* Logo Container */}
            <div className="w-full h-44 flex items-center justify-center">
              <Image
                src={sponsor.logoSrc}
                alt={sponsor.name}
                width={180}
                height={90}
                className="h-auto max-w-full rounded-none object-contain"
              />
            </div>

            {/* Content Container */}
            <div className="flex flex-col items-center gap-4 flex-1">
              <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-slate-900">
                {sponsor.name}
              </h2>

              <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-light">
                {sponsor.description}
              </p>

              <div className="pt-2 mt-auto">
                <Button
                  href={sponsor.downloadUrl}
                  download={true}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="md"
                  icon={<IconDownload size={18} />}
                  className="px-6"
                >
                  {sponsor.downloadLabel}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { Path } from "../lib/path";
import WebLayout from "../components/common/WebLayout";

export default function NotFoundPage() {
  return (
    <WebLayout footer={true} header={true}>
      <section className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center bg-white px-4 pt-36 pb-20 overflow-hidden">
        {/* Modern decorative grid background pattern */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

        {/* Floating background gradient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-[400px] h-[400px] rounded-full bg-[#007CBA]/5 blur-[80px]" />

        <div className="max-w-md w-full flex flex-col items-center text-center">
          {/* 404 text */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-[96px] md:text-[120px] font-unbounded font-bold leading-none tracking-tighter text-black/10 select-none mb-2"
          >
            404
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="text-2xl md:text-3xl font-unbounded font-semibold text-black tracking-tight mb-4 uppercase"
          >
            Page <span className="text-[var(--blue-primary)]">Not Found</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="text-black/60 text-sm md:text-base leading-relaxed mb-10 font-sans max-w-sm"
          >
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="w-full"
          >
            <Link
              href={Path.home}
              className="inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all focus-visible:outline-none bg-blue-primary hover:brightness-95 text-white h-11 px-8 text-xs tracking-wider uppercase group shadow-md shadow-[#007CBA]/10 font-sans"
            >
              <span>Back to Home</span>
              <IconArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </WebLayout>
  )
}

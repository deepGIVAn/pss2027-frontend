"use client";

import { motion } from "framer-motion";
import Image from "next/image";

type ExpectCard = {
  title: string;
  description: string;
  image: string;
};

const cards: ExpectCard[] = [
  {
    title: "Transformative Keynotes",
    description: "Ideas that reshape how you think about speaking",
    image: "/images/journey1.jpeg",
  },
  {
    title: "Breakout Masterclasses",
    description: "Hands-on learning from the best in the world",
    image: "/images/expect-masterclass.jpg",
  },
  {
    title: "Panel Conversations",
    description: "Real dialogue between industry leaders",
    image: "/images/journey2.jpeg",
  },
  {
    title: "Awards & Gala Night",
    description: "Celebrating excellence on and off the stage",
    image: "/images/journey3.jpeg",
  },
  {
    title: "Book Launches & Displays",
    description: "Where ideas find their permanent form",
    image: "/images/journey4.jpeg",
  },
  {
    title: "Networking That Matters",
    description: "Connections that outlast the event",
    image: "/images/2nd-section.avif",
  },
];

const stats = [
  { value: "15+", label: "GLOBAL SPEAKER EXPERTS" },
  { value: "10+", label: "COUNTRIES REPRESENTED" },
  { value: "2", label: "DAYS OF IMMERSION" },
  { value: "500+", label: "DELEGATES EXPECTED" },
] as const;

const cardContainer = {
  rest: {
    y: 0,
    boxShadow: "0 12px 40px rgba(0,0,0,0.08)",
  },
  hover: {
    y: -1,
    boxShadow: "0 28px 56px rgba(0,0,0,0.14)",
  },
} as const;

const cardImage = {
  rest: { scale: 1 },
  hover: { scale: 1.07 },
};

const cardShade = {
  rest: { opacity: 1 },
  hover: { opacity: 0.92 },
};

const cardCopy = {
  rest: { y: 0 },
  hover: { y: -4 },
};

function ExpectCardTile({ card }: { card: ExpectCard }) {
  return (
    <motion.article
      initial="rest"
      whileHover="hover"
      animate="rest"
      variants={cardContainer}
      transition={{ type: "spring", stiffness: 380, damping: 28 }}
      whileTap={{ scale: 0.99 }}
      className="relative aspect-[4/3] min-h-[200px] cursor-pointer overflow-hidden rounded-[15px] bg-black/5 shadow-[0_12px_40px_rgba(0,0,0,0.08)]"
      style={{ willChange: "transform" }}
    >
      <motion.div
        className="absolute inset-0"
        variants={cardImage}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        style={{ willChange: "transform" }}
      >
        <Image
          src={card.image}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
      </motion.div>

      <motion.div
        variants={cardShade}
        transition={{ duration: 0.35 }}
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
        aria-hidden
      />

      <motion.div
        variants={cardCopy}
        transition={{ type: "spring", stiffness: 420, damping: 28 }}
        className="absolute inset-x-0 bottom-0 z-[1] p-5 md:p-6"
      >
        <h3 className="text-base font-semibold tracking-tight text-white md:text-lg">
          {card.title}
        </h3>
        <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-white/85 md:text-sm">
          {card.description}
        </p>
      </motion.div>
    </motion.article>
  );
}

export default function ExpectWhat() {
  return (
    <section className="w-full bg-white text-black">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-20 md:py-28">
        <h2 className="text-center text-xl md:text-5xl font-regular leading-[58px] tracking-tight">
          WHAT TO EXPECT AT PSS 2027
        </h2>
        <p className="text-center mt-6 text-sm leading-6 text-black/90">
          Experience transformative conversations, groundbreaking ideas, and global networking.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 bg-white sm:grid-cols-2 md:mt-14 md:grid-cols-3">
          {cards.map((card) => (
            <ExpectCardTile key={card.title} card={card} />
          ))}
        </div>

        <div className="max-w-4xl justify-center mx-auto mt-14 grid grid-cols-2 gap-8 md:mt-20 md:grid-cols-4 md:gap-6">
          {stats.map((s) => (
            <motion.div
              key={s.label}
              className="text-center"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{
                y: -4,
                transition: { type: "spring", stiffness: 400, damping: 22 },
              }}
            >
              <motion.p
                className="text-3xl font-light tracking-tight text-black md:text-4xl"
                whileHover={{
                  color: "var(--blue-primary)",
                  transition: { duration: 0.2 },
                }}
              >
                {s.value}
              </motion.p>
              <p className="mt-2 text-[10px] font-medium tracking-[0.22em] text-black/45">
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

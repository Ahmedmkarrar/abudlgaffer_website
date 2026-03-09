"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MARQUEE_ITEMS } from "@/lib/constants";

interface MarqueeProps {
  reverse?: boolean;
  speed?: number;
}

function MarqueeRow({ reverse = false, speed = 30 }: MarqueeProps) {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="flex overflow-hidden w-full">
      <motion.div
        className="flex shrink-0 gap-0 whitespace-nowrap"
        animate={{
          x: reverse ? ["0%", "25%"] : ["0%", "-25%"],
        }}
        transition={{
          duration: speed,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {items.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-0 shrink-0"
          >
            <span
              className={`font-bebas text-[clamp(28px,5vw,64px)] tracking-[0.08em] px-6 whitespace-nowrap ${
                i % 3 === 0
                  ? "text-white"
                  : i % 3 === 1
                  ? "text-[rgba(201,168,76,0.9)]"
                  : "text-[rgba(255,255,255,0.2)]"
              }`}
            >
              {item}
            </span>
            <span className="text-[#C9A84C] opacity-40 text-xl shrink-0">✦</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function Marquee() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  return (
    <motion.section
      ref={containerRef}
      style={{ opacity }}
      className="relative w-full py-10 overflow-hidden bg-[#0A0A0A]"
      id="marquee"
    >
      {/* Gold border lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(201,168,76,0.3)] to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(201,168,76,0.3)] to-transparent" />

      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0A0A0A] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0A0A0A] to-transparent z-10 pointer-events-none" />

      <div className="flex flex-col gap-4">
        <MarqueeRow reverse={false} speed={35} />
        <MarqueeRow reverse={true} speed={28} />
      </div>
    </motion.section>
  );
}

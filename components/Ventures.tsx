"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { VENTURES } from "@/lib/constants";

function VentureCard({
  venture,
  index,
}: {
  venture: (typeof VENTURES)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.a
      ref={ref}
      href={venture.href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.12,
        ease: [0.215, 0.61, 0.355, 1],
      }}
      className="group relative flex flex-col bg-[#0D0D0D] border border-[#1E1E1E] hover:border-[rgba(201,168,76,0.25)] p-10 venture-card overflow-hidden"
    >
      {/* Background glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 30% 30%, rgba(201,168,76,0.06) 0%, transparent 60%)",
        }}
      />

      {/* Top corner accent */}
      <div className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: "radial-gradient(circle at top right, rgba(201,168,76,0.12) 0%, transparent 70%)",
        }}
      />

      {/* Number */}
      <div
        className="font-bebas text-[80px] leading-none absolute -top-3 -right-2 select-none pointer-events-none transition-colors duration-500"
        style={{ color: "rgba(201,168,76,0.05)" }}
      >
        {venture.number}
      </div>

      {/* Tag */}
      <div className="inline-flex items-center gap-2 mb-8">
        <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]" />
        <span className="font-mono text-[10px] tracking-[0.35em] text-[#C9A84C] uppercase">
          {venture.tag}
        </span>
      </div>

      {/* Title */}
      <h3 className="font-bebas text-[clamp(28px,3.5vw,44px)] leading-tight tracking-wide text-white group-hover:text-[#E8C97A] transition-colors duration-400 mb-4">
        {venture.title}
      </h3>

      {/* Description */}
      <p className="font-cormorant text-[clamp(15px,1.3vw,18px)] text-[rgba(255,255,255,0.45)] leading-relaxed flex-1 mb-10">
        {venture.description}
      </p>

      {/* CTA */}
      <div className="flex items-center gap-3 group/cta">
        <span className="font-mono text-[11px] tracking-[0.3em] text-[#C9A84C] uppercase group-hover/cta:text-[#E8C97A] transition-colors duration-300">
          {venture.cta}
        </span>
        <div className="flex items-center gap-1 overflow-hidden">
          <span className="block w-6 h-px bg-[#C9A84C] group-hover:translate-x-1.5 transition-transform duration-300" />
          <span className="font-mono text-[#C9A84C] text-xs">→</span>
        </div>
      </div>

      {/* Bottom progress line */}
      <div className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full bg-gradient-to-r from-[#C9A84C] via-[#E8C97A] to-transparent transition-all duration-700" />
    </motion.a>
  );
}

export default function Ventures() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="ventures"
      className="relative w-full py-32 px-6 md:px-16 bg-[#0A0A0A]"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(201,168,76,0.2)] to-transparent" />

      {/* Section header */}
      <div ref={ref} className="flex flex-col items-center gap-4 mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4"
        >
          <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#C9A84C]" />
          <span className="font-mono text-[10px] tracking-[0.4em] text-[#C9A84C] uppercase">
            The Portfolio
          </span>
          <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#C9A84C]" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-bebas text-[clamp(48px,8vw,100px)] leading-none tracking-wide text-center text-white"
        >
          Ventures &{" "}
          <span
            style={{
              background:
                "linear-gradient(135deg, #C9A84C 0%, #E8C97A 50%, #A07830 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Operations
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-cormorant text-[clamp(16px,1.5vw,20px)] text-[rgba(255,255,255,0.4)] italic text-center max-w-xl"
        >
          Four engines of wealth, all running at full throttle.
        </motion.p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#1A1A1A] max-w-6xl mx-auto">
        {VENTURES.map((venture, i) => (
          <VentureCard key={venture.title} venture={venture} index={i} />
        ))}
      </div>
    </section>
  );
}

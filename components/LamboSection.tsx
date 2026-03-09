"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

export default function LamboSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const textY = useTransform(scrollYProgress, [0, 1], [-60, 60]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.4, 0.7, 0.7, 0.4]);

  return (
    <section
      ref={ref}
      className="relative w-full min-h-[80vh] flex items-center justify-center overflow-hidden bg-[#060606]"
    >
      {/* Background — deep gradient simulating the Lambo atmosphere */}
      <motion.div
        style={{ scale: bgScale, opacity: bgOpacity }}
        className="absolute inset-0"
      >
        {/* Layered radial glows */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 70% 80% at 80% 50%, rgba(201,168,76,0.12) 0%, transparent 55%),
              radial-gradient(ellipse 40% 60% at 20% 50%, rgba(201,168,76,0.05) 0%, transparent 60%),
              linear-gradient(180deg, #060606 0%, #0F0A04 40%, #0D0B06 60%, #060606 100%)
            `,
          }}
        />
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(201,168,76,1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(201,168,76,1) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />
      </motion.div>

      {/* Decorative lines */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[rgba(201,168,76,0.2)] to-transparent" />
      <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[rgba(201,168,76,0.2)] to-transparent" />

      {/* Content */}
      <motion.div
        style={{ y: textY }}
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-10"
        >
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#C9A84C]" />
          <span className="font-mono text-[10px] tracking-[0.4em] text-[#C9A84C] uppercase">
            2017 Lamborghini Huracán Spyder
          </span>
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#C9A84C]" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.215, 0.61, 0.355, 1] }}
          className="font-bebas text-[clamp(60px,12vw,160px)] leading-none tracking-wide"
        >
          <span className="text-white">THE </span>
          <span
            style={{
              background: "linear-gradient(135deg, #C9A84C 0%, #F5E08A 35%, #C9A84C 65%, #8A6620 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            TROPHY
          </span>
          <br />
          <span className="text-white">OF </span>
          <span
            style={{
              background: "linear-gradient(135deg, #C9A84C 0%, #F5E08A 35%, #C9A84C 65%, #8A6620 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            OBSESSION
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="font-cormorant text-[clamp(18px,2vw,24px)] text-[rgba(255,255,255,0.45)] italic leading-relaxed mt-8 max-w-2xl"
        >
          The Huracán isn&apos;t a flex. It&apos;s a reminder. Every morning Abdullah sees it, he remembers the deals he grinded, the calls he made, the nights he didn&apos;t sleep. The car is just the receipt.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={inView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="w-full max-w-sm h-px mt-12 origin-center"
          style={{ background: "linear-gradient(90deg, transparent, #C9A84C, transparent)" }}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-3 gap-12 mt-12"
        >
          {[
            { v: "80+", l: "Cars in Collection" },
            { v: "2017", l: "Huracán Spyder" },
            { v: "V10", l: "5.2L Engine" },
          ].map((s) => (
            <div key={s.l} className="flex flex-col items-center gap-2">
              <span className="font-bebas text-4xl tracking-wide"
                style={{
                  background: "linear-gradient(135deg, #C9A84C 0%, #E8C97A 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {s.v}
              </span>
              <span className="font-mono text-[9px] tracking-[0.3em] text-[rgba(255,255,255,0.3)] uppercase text-center">{s.l}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

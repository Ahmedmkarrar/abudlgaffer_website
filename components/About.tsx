"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lineHeight = useTransform(scrollYProgress, [0, 0.5], ["0%", "100%"]);

  const paragraphs = [
    "In 2017, with nothing but hunger and a vision, Abdullah Ghaffar stepped into real estate. No silver spoon. No blueprint. Just relentless execution in the streets of Chicago.",
    "What started as a single wholesale deal grew into a $10M+ real estate empire — 500+ wholesale transactions, 60+ rental properties, and a cold calling army of 400+ professionals.",
    "He didn't stop at real estate. AK Callers became one of the most trusted lead generation companies in the industry. Homerun Equity expanded his JV network nationwide. And through it all, he documented every step — building an audience of millions who watch him build in real time.",
    "80+ cars. A Lamborghini Huracán. Multiple 7-figure businesses. But ask Abdullah what drives him, and he'll tell you it was never about the toys. It was always about proving that if you outwork everyone — every single day — the universe has no choice but to deliver.",
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="relative w-full py-24 sm:py-32 px-5 sm:px-8 md:px-16 bg-[#080808] overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(201,168,76,0.2)] to-transparent" />

      {/* Large background text */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-bebas text-[25vw] leading-none select-none pointer-events-none whitespace-nowrap"
        style={{ color: "rgba(255,255,255,0.015)" }}
      >
        EMPIRE
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_2fr] gap-16 md:gap-24 items-start">
        {/* Left column — sticky header */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="md:sticky md:top-32 flex flex-col gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-8 h-px bg-gradient-to-r from-transparent to-[#C9A84C]" />
            <span className="font-mono text-[10px] tracking-[0.4em] text-[#C9A84C] uppercase">
              Origin Story
            </span>
          </div>

          <h2
            className="font-bebas text-[clamp(52px,7vw,88px)] leading-none tracking-wide"
            style={{
              background: "linear-gradient(170deg, #FFFFFF 0%, rgba(255,255,255,0.5) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            From Zero to Empire
          </h2>

          <p className="font-cormorant text-xl italic text-[rgba(255,255,255,0.35)] leading-relaxed">
            Chicago, 2017. <br />One man. One mission.
          </p>

          {/* Animated vertical line */}
          <div className="relative w-px h-40 bg-[#1E1E1E] mt-4">
            <motion.div
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-[#C9A84C] to-[rgba(201,168,76,0.2)]"
              style={{ height: lineHeight }}
            />
          </div>

          {/* Stats sidebar */}
          <div className="flex flex-col gap-6 mt-4">
            {[
              { label: "Years in Game", value: "8+" },
              { label: "City", value: "Chicago, IL" },
              { label: "Platform", value: "@ihustlebro" },
            ].map((item) => (
              <div key={item.label} className="flex flex-col gap-1 border-l-2 border-[rgba(201,168,76,0.2)] pl-4">
                <span className="font-mono text-[9px] tracking-[0.3em] text-[rgba(255,255,255,0.3)] uppercase">{item.label}</span>
                <span className="font-cormorant text-xl text-[rgba(201,168,76,0.8)]">{item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right column — story paragraphs */}
        <div className="flex flex-col gap-12">
          {paragraphs.map((para, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15 + i * 0.12 }}
              className="group relative"
            >
              {/* Paragraph number */}
              <span className="absolute -left-6 top-1 font-mono text-[9px] text-[rgba(201,168,76,0.25)] select-none">
                {String(i + 1).padStart(2, "0")}
              </span>

              <p className="font-cormorant text-[clamp(18px,1.6vw,22px)] text-[rgba(255,255,255,0.65)] leading-[1.85] border-l border-[rgba(201,168,76,0.1)] group-hover:border-[rgba(201,168,76,0.3)] pl-6 transition-colors duration-400">
                {para}
              </p>
            </motion.div>
          ))}

          {/* Pull quote */}
          <motion.blockquote
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.7 }}
            className="relative pl-8 py-6 border-l-2 border-[#C9A84C] mt-6"
          >
            <div
              className="absolute top-0 left-0 right-0 bottom-0 opacity-50"
              style={{ background: "radial-gradient(ellipse at left, rgba(201,168,76,0.06) 0%, transparent 60%)" }}
            />
            <p className="font-cormorant text-[clamp(22px,2.5vw,30px)] italic text-white leading-[1.5] relative z-10">
              &ldquo;If you outwork everyone — every single day —<br />
              the universe has no choice but to deliver.&rdquo;
            </p>
            <div className="flex items-center gap-3 mt-4">
              <span className="font-mono text-[10px] tracking-[0.3em] text-[rgba(201,168,76,0.6)] uppercase">
                — Abdullah Ghaffar
              </span>
            </div>
          </motion.blockquote>
        </div>
      </div>
    </section>
  );
}

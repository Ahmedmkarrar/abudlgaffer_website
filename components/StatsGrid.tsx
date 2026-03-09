"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { STATS } from "@/lib/constants";

function CountUp({
  target,
  duration = 2.2,
  started,
}: {
  target: number;
  duration?: number;
  started: boolean;
}) {
  const [count, setCount] = useState(0);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    if (!started) return;
    const start = performance.now();
    const startValue = 0;

    const update = (now: number) => {
      const elapsed = (now - start) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(startValue + (target - startValue) * eased));
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(update);
      } else {
        setCount(target);
      }
    };

    frameRef.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frameRef.current);
  }, [started, target, duration]);

  return <>{count.toLocaleString()}</>;
}

function StatCard({
  stat,
  index,
}: {
  stat: (typeof STATS)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.08,
        ease: [0.215, 0.61, 0.355, 1],
      }}
      className="group relative bg-[#0D0D0D] border border-[#1E1E1E] hover:border-[rgba(201,168,76,0.3)] p-8 flex flex-col gap-3 transition-all duration-500 venture-card"
    >
      {/* Corner accent */}
      <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-[rgba(201,168,76,0.25)] group-hover:border-[rgba(201,168,76,0.6)] transition-colors duration-500" />
      <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-[rgba(201,168,76,0.1)] group-hover:border-[rgba(201,168,76,0.3)] transition-colors duration-500" />

      {/* Glow on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(201,168,76,0.06) 0%, transparent 70%)" }}
      />

      <div className="font-mono text-[10px] tracking-[0.35em] text-[rgba(201,168,76,0.5)] uppercase mb-2">
        {String(index + 1).padStart(2, "0")}
      </div>

      <div className="font-bebas text-[clamp(40px,6vw,72px)] leading-none tracking-wide"
        style={{
          background: "linear-gradient(135deg, #C9A84C 0%, #E8C97A 50%, #A07830 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        {stat.prefix && <span>{stat.prefix}</span>}
        <CountUp target={stat.value} started={inView} />
        {stat.suffix}
      </div>

      <div className="font-mono text-[11px] tracking-[0.25em] text-[rgba(255,255,255,0.4)] uppercase">
        {stat.label}
      </div>

      {/* Bottom line */}
      <div className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full bg-gradient-to-r from-[#C9A84C] to-transparent transition-all duration-700" />
    </motion.div>
  );
}

export default function StatsGrid() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="stats"
      ref={ref}
      className="relative w-full py-32 px-6 md:px-16 bg-[#080808]"
    >
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="flex flex-col items-center gap-4 mb-20"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#C9A84C]" />
          <span className="font-mono text-[10px] tracking-[0.4em] text-[#C9A84C] uppercase">By The Numbers</span>
          <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#C9A84C]" />
        </div>
        <h2 className="font-bebas text-[clamp(48px,8vw,100px)] leading-none tracking-wide text-center text-white">
          The Empire in <span style={{
            background: "linear-gradient(135deg, #C9A84C 0%, #E8C97A 50%, #A07830 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}>Numbers</span>
        </h2>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#1E1E1E] max-w-6xl mx-auto">
        {STATS.map((stat, i) => (
          <StatCard key={stat.label} stat={stat} index={i} />
        ))}
      </div>
    </section>
  );
}

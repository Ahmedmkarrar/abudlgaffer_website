"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { PROFILE_PHOTO } from "@/lib/constants";

export default function PhotoSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 30]);

  return (
    <section
      id="gallery"
      ref={ref}
      className="relative w-full py-24 sm:py-32 px-5 sm:px-8 md:px-16 bg-[#080808] overflow-hidden"
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[rgba(201,168,76,0.2)] to-transparent" />

      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        style={{ overflow: "hidden" }}
      >
        <span
          className="font-bebas text-[30vw] leading-none whitespace-nowrap"
          style={{ color: "rgba(255,255,255,0.012)" }}
        >
          CHICAGO
        </span>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center gap-4 mb-12 sm:mb-16"
        >
          <div className="flex items-center gap-4">
            <div className="w-8 sm:w-12 h-px bg-gradient-to-r from-transparent to-[#C9A84C]" />
            <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.3em] sm:tracking-[0.4em] text-[#C9A84C] uppercase text-center">
              The Man Behind The Empire
            </span>
            <div className="w-8 sm:w-12 h-px bg-gradient-to-l from-transparent to-[#C9A84C]" />
          </div>
          <h2 className="font-bebas text-[clamp(40px,7vw,100px)] leading-none tracking-wide text-center text-white">
            Meet{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #C9A84C 0%, #E8C97A 50%, #A07830 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Abdullah
            </span>
          </h2>
        </motion.div>

        {/* Photo grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 items-start">
          {/* Large left photo — his real profile picture */}
          <motion.div
            style={{ y: y1 }}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="group md:col-span-2 relative overflow-hidden border border-[rgba(201,168,76,0.15)] hover:border-[rgba(201,168,76,0.4)] transition-all duration-500"
          >
            <div className="aspect-[4/3] sm:aspect-[16/9] relative">
              <Image
                src={PROFILE_PHOTO}
                alt="Abdullah Ghaffar — Serial Entrepreneur"
                fill
                className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                unoptimized
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 p-5 sm:p-8">
                <span className="font-mono text-[9px] tracking-[0.3em] text-[#C9A84C] uppercase">
                  Serial Entrepreneur
                </span>
                <p className="font-bebas text-3xl sm:text-4xl tracking-wide text-white mt-1 leading-tight">
                  Abdullah Ghaffar
                </p>
                <p className="font-cormorant text-base sm:text-lg italic text-[rgba(255,255,255,0.55)] mt-1">
                  Chicago, Illinois · @ihustlebro
                </p>
              </div>
            </div>
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[rgba(201,168,76,0.5)] group-hover:border-[#C9A84C] transition-colors duration-400" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[rgba(201,168,76,0.2)] group-hover:border-[rgba(201,168,76,0.5)] transition-colors duration-400" />
          </motion.div>

          {/* Right column */}
          <motion.div style={{ y: y2 }} className="flex flex-col gap-4">
            {/* Profile card */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="group relative bg-[#0D0D0D] border border-[rgba(201,168,76,0.15)] hover:border-[rgba(201,168,76,0.35)] transition-all duration-400 p-6 sm:p-8"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(201,168,76,0.07) 0%, transparent 70%)" }}
              />
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-full border-2 border-[rgba(201,168,76,0.5)] overflow-hidden shrink-0">
                  <Image
                    src={PROFILE_PHOTO}
                    alt="Abdullah Ghaffar"
                    width={56}
                    height={56}
                    className="object-cover w-full h-full"
                    unoptimized
                  />
                </div>
                <div>
                  <p className="font-bebas text-xl tracking-wide text-white leading-tight">Abdullah Ghaffar</p>
                  <p className="font-mono text-[9px] tracking-[0.3em] text-[rgba(201,168,76,0.6)] uppercase">@ihustlebro</p>
                </div>
              </div>
              <p className="font-cormorant text-base sm:text-lg text-[rgba(255,255,255,0.5)] italic leading-relaxed mb-5">
                Chicago-based serial entrepreneur building a generational real estate empire, one deal at a time.
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "YouTube", href: "https://youtube.com/@ihustlebro" },
                  { label: "Instagram", href: "https://instagram.com/ihustlebro" },
                  { label: "Linktree", href: "https://linktr.ee/ihustlebro" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[9px] tracking-[0.2em] text-[rgba(201,168,76,0.6)] uppercase border border-[rgba(201,168,76,0.2)] hover:border-[rgba(201,168,76,0.5)] hover:text-[#C9A84C] px-3 py-1.5 transition-all duration-300"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
              <div className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full bg-gradient-to-r from-[#C9A84C] to-transparent transition-all duration-700" />
            </motion.div>

            {/* Stats card */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="bg-[#0D0D0D] border border-[rgba(201,168,76,0.1)] p-5 sm:p-6 grid grid-cols-2 gap-4"
            >
              {[
                { v: "$10M+", l: "Real Estate" },
                { v: "500+", l: "Deals" },
                { v: "60+", l: "Rentals" },
                { v: "80+", l: "Cars" },
              ].map((s) => (
                <div key={s.l} className="flex flex-col gap-1">
                  <span
                    className="font-bebas text-2xl sm:text-3xl tracking-wide"
                    style={{
                      background: "linear-gradient(135deg, #C9A84C, #E8C97A)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {s.v}
                  </span>
                  <span className="font-mono text-[9px] tracking-[0.2em] text-[rgba(255,255,255,0.3)] uppercase">{s.l}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* CTA row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mt-10"
        >
          <a
            href="https://instagram.com/ihustlebro"
            target="_blank"
            rel="noopener noreferrer"
            className="group text-center border border-[rgba(201,168,76,0.25)] hover:border-[rgba(201,168,76,0.6)] hover:bg-[rgba(201,168,76,0.05)] px-8 py-4 transition-all duration-400"
          >
            <span className="font-mono text-[11px] tracking-[0.3em] text-[rgba(201,168,76,0.7)] uppercase group-hover:text-[#E8C97A] transition-colors">
              Follow on Instagram
            </span>
          </a>
          <a
            href="https://linktr.ee/ihustlebro"
            target="_blank"
            rel="noopener noreferrer"
            className="group text-center bg-[rgba(201,168,76,0.08)] border border-[rgba(201,168,76,0.3)] hover:bg-[rgba(201,168,76,0.15)] hover:border-[rgba(201,168,76,0.6)] px-8 py-4 transition-all duration-400"
          >
            <span className="font-mono text-[11px] tracking-[0.3em] text-[#C9A84C] uppercase group-hover:text-[#E8C97A] transition-colors">
              All Links → Linktree
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

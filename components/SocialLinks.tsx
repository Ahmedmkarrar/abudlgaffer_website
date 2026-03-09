"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SOCIAL_LINKS } from "@/lib/constants";

const ICON_SVG: Record<string, React.ReactNode> = {
  YT: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
  IG: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  ),
  TK: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  ),
  FB: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  ),
  X: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  LI: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  LT: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M8.953 0l2.546 2.546-2.546 2.546L6.407 2.546zm5.594 0l-2.546 2.546 2.546 2.546 2.546-2.546zM11.5 5.094L8.954 7.64l2.546 2.546L14.046 7.64zm0 5.094L8.954 12.734l2.546 2.546 2.546-2.546zm-5.094 0L3.86 12.734l2.546 2.546L9.0 12.734zm10.188 0l-2.546 2.546 2.546 2.546 2.546-2.546zm-5.094 5.094l-2.546 2.546v4.953h5.094v-4.953z" />
    </svg>
  ),
};

export default function SocialLinks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="connect"
      ref={ref}
      className="relative w-full py-32 px-6 md:px-16 bg-[#0A0A0A] overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(201,168,76,0.2)] to-transparent" />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,168,76,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center gap-4 mb-16"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#C9A84C]" />
            <span className="font-mono text-[10px] tracking-[0.4em] text-[#C9A84C] uppercase">
              Follow The Journey
            </span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#C9A84C]" />
          </div>
          <h2 className="font-bebas text-[clamp(48px,8vw,100px)] leading-none tracking-wide text-center text-white">
            Find Me{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, #C9A84C 0%, #E8C97A 50%, #A07830 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Everywhere
            </span>
          </h2>
          <p className="font-cormorant text-[clamp(16px,1.5vw,20px)] text-[rgba(255,255,255,0.4)] italic text-center max-w-lg">
            10M+ views and counting. The content never stops.
          </p>
        </motion.div>

        {/* Linktree CTA — top banner */}
        <motion.a
          href="https://linktr.ee/ihustlebro"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="group flex items-center justify-between gap-6 border border-[rgba(201,168,76,0.3)] hover:border-[rgba(201,168,76,0.7)] bg-[rgba(201,168,76,0.04)] hover:bg-[rgba(201,168,76,0.08)] p-6 mb-6 transition-all duration-400"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[rgba(201,168,76,0.1)] border border-[rgba(201,168,76,0.3)] flex items-center justify-center">
              <span className="text-[#C9A84C] font-mono text-xs font-bold">↗</span>
            </div>
            <div>
              <p className="font-bebas text-xl tracking-widest text-white">All Links in One Place</p>
              <p className="font-mono text-[10px] tracking-[0.3em] text-[rgba(201,168,76,0.6)] uppercase">linktr.ee/ihustlebro</p>
            </div>
          </div>
          <span className="font-mono text-xs tracking-[0.25em] text-[rgba(201,168,76,0.6)] uppercase group-hover:text-[#C9A84C] transition-colors hidden sm:block">
            Open Linktree →
          </span>
        </motion.a>

        {/* Social grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {SOCIAL_LINKS.filter((l) => l.icon !== "LT").map((link, i) => (
            <motion.a
              key={link.platform}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.07 }}
              className="group relative flex items-center gap-4 bg-[#0D0D0D] border border-[#1E1E1E] hover:border-[rgba(201,168,76,0.35)] p-5 transition-all duration-400 overflow-hidden"
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at 0% 50%, rgba(201,168,76,0.07) 0%, transparent 60%)",
                }}
              />

              {/* Icon */}
              <div className="relative flex items-center justify-center w-10 h-10 border border-[rgba(201,168,76,0.2)] group-hover:border-[rgba(201,168,76,0.55)] bg-[rgba(201,168,76,0.04)] group-hover:bg-[rgba(201,168,76,0.08)] transition-all duration-400 shrink-0">
                <span className="text-[rgba(201,168,76,0.7)] group-hover:text-[#C9A84C] transition-colors duration-300">
                  {ICON_SVG[link.icon] ?? (
                    <span className="font-mono text-xs font-bold">{link.icon}</span>
                  )}
                </span>
              </div>

              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="font-mono text-[9px] tracking-[0.25em] text-[rgba(255,255,255,0.3)] uppercase truncate">
                  {link.platform}
                </span>
                <span className="font-cormorant text-base text-[rgba(255,255,255,0.65)] group-hover:text-[#C9A84C] transition-colors duration-300 truncate">
                  {link.handle}
                </span>
              </div>

              <span className="ml-auto font-mono text-xs text-transparent group-hover:text-[rgba(201,168,76,0.5)] transition-all duration-300 shrink-0">
                →
              </span>

              <div className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full bg-gradient-to-r from-[#C9A84C] to-transparent transition-all duration-600" />
            </motion.a>
          ))}
        </div>

        {/* YouTube subscribe row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex justify-center mt-8"
        >
          <a
            href="https://youtube.com/@ihustlebro"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 border border-[rgba(201,168,76,0.3)] hover:border-[rgba(201,168,76,0.7)] px-10 py-5 transition-all duration-400 hover:bg-[rgba(201,168,76,0.05)]"
          >
            <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-[#C9A84C] border-b-[6px] border-b-transparent group-hover:border-l-[#E8C97A] transition-colors duration-300" />
            <span className="font-mono text-xs tracking-[0.3em] text-[rgba(201,168,76,0.8)] uppercase group-hover:text-[#E8C97A] transition-colors duration-300">
              Subscribe on YouTube → @ihustlebro
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Particles from "./Particles";
import { PROFILE_PHOTO } from "@/lib/constants";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Ventures", href: "#ventures" },
  { label: "YouTube", href: "#youtube" },
  { label: "Links", href: "#links" },
  { label: "Connect", href: "#connect" },
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 180]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 600], [1, 1.08]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMouseX((e.clientX - rect.left - rect.width / 2) / rect.width);
    setMouseY((e.clientY - rect.top - rect.height / 2) / rect.height);
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 80, rotateX: -20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.9,
        ease: [0.215, 0.61, 0.355, 1] as [number, number, number, number],
        delay: i * 0.04,
      },
    }),
  };

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.04, delayChildren: 0.3 } },
  };

  const firstName = "ABDULLAH";
  const lastName = "GHAFFAR";

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#080808]"
      id="hero"
    >
      <Particles count={60} />

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 60% 50% at ${50 + mouseX * 10}% ${50 + mouseY * 10}%, rgba(201,168,76,0.07) 0%, transparent 70%)`,
        }}
      />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[rgba(201,168,76,0.3)] to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[rgba(201,168,76,0.15)] to-transparent" />

      {/* ── NAVBAR ── */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="absolute top-0 inset-x-0 flex items-center justify-between px-5 sm:px-8 md:px-16 py-6 z-30"
      >
        {/* Logo */}
        <span className="font-mono text-[10px] sm:text-xs tracking-[0.3em] text-[rgba(201,168,76,0.7)] uppercase select-none">
          @ihustlebro
        </span>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8 lg:gap-10">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="nav-link font-mono text-[11px] tracking-[0.2em] text-[rgba(255,255,255,0.4)] hover:text-[#C9A84C] transition-colors duration-300 uppercase"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href="https://abdullahghaffarstea0bb23.myclickfunnels.com/applypage"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center border border-[rgba(201,168,76,0.4)] text-[#C9A84C] font-mono text-[11px] tracking-[0.2em] uppercase px-5 py-2 hover:bg-[rgba(201,168,76,0.08)] transition-all duration-300"
        >
          Apply Now
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col justify-center gap-1.5 p-2 -mr-2 z-50"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          <motion.span
            animate={mobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
            className="block w-6 h-px bg-[#C9A84C]"
          />
          <motion.span
            animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
            className="block w-4 h-px bg-[#C9A84C]"
          />
          <motion.span
            animate={mobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
            className="block w-5 h-px bg-[#C9A84C]"
          />
        </button>
      </motion.nav>

      {/* ── MOBILE MENU OVERLAY ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.35, ease: [0.215, 0.61, 0.355, 1] as [number,number,number,number] }}
            className="fixed inset-0 z-20 bg-[#080808]/97 backdrop-blur-md flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {/* Profile row */}
            <div className="flex flex-col items-center gap-3 mb-4">
              <div className="w-16 h-16 rounded-full border-2 border-[rgba(201,168,76,0.5)] overflow-hidden">
                <Image
                  src={PROFILE_PHOTO}
                  alt="Abdullah Ghaffar"
                  width={64}
                  height={64}
                  className="object-cover w-full h-full"
                  unoptimized
                />
              </div>
              <span className="font-mono text-[10px] tracking-[0.35em] text-[rgba(201,168,76,0.6)] uppercase">@ihustlebro</span>
            </div>

            {NAV_LINKS.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={() => setMobileMenuOpen(false)}
                className="font-bebas text-4xl tracking-widest text-white hover:text-[#C9A84C] transition-colors duration-300"
              >
                {item.label}
              </motion.a>
            ))}

            <motion.a
              href="https://abdullahghaffarstea0bb23.myclickfunnels.com/applypage"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: NAV_LINKS.length * 0.07 }}
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 bg-[#C9A84C] text-black font-mono text-xs tracking-[0.25em] uppercase px-10 py-4"
            >
              Apply Now
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── HERO CONTENT ── */}
      <motion.div
        style={{ y, opacity, scale }}
        className="relative z-10 flex flex-col items-center text-center px-5 sm:px-8"
      >
        {/* Profile photo — small, above name */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-8 w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-[rgba(201,168,76,0.5)] overflow-hidden"
          style={{ boxShadow: "0 0 40px rgba(201,168,76,0.2), 0 0 80px rgba(201,168,76,0.08)" }}
        >
          <Image
            src={PROFILE_PHOTO}
            alt="Abdullah Ghaffar"
            width={96}
            height={96}
            className="object-cover w-full h-full"
            priority
            unoptimized
          />
        </motion.div>

        {/* Overline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="w-8 sm:w-12 h-px bg-gradient-to-r from-transparent to-[#C9A84C]" />
          <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.3em] sm:tracking-[0.4em] text-[#C9A84C] uppercase">
            Serial Entrepreneur · Chicago, IL
          </span>
          <div className="w-8 sm:w-12 h-px bg-gradient-to-l from-transparent to-[#C9A84C]" />
        </motion.div>

        {/* Name — massive display */}
        <div className="overflow-hidden">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap justify-center"
            style={{ perspective: "800px" }}
          >
            {firstName.split("").map((letter, i) => (
              <motion.span
                key={`f-${i}`}
                custom={i}
                variants={letterVariants}
                className="font-bebas leading-none tracking-wide text-white"
                style={{
                  display: "inline-block",
                  transformStyle: "preserve-3d",
                  fontSize: "clamp(48px,12vw,160px)",
                }}
              >
                {letter}
              </motion.span>
            ))}
          </motion.div>
        </div>

        <div className="overflow-hidden mt-[-0.05em]">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap justify-center"
            style={{ perspective: "800px" }}
          >
            {lastName.split("").map((letter, i) => (
              <motion.span
                key={`l-${i}`}
                custom={i + firstName.length}
                variants={letterVariants}
                className="font-bebas leading-none tracking-wide"
                style={{
                  display: "inline-block",
                  transformStyle: "preserve-3d",
                  fontSize: "clamp(48px,12vw,160px)",
                  background: "linear-gradient(135deg, #C9A84C 0%, #E8C97A 40%, #C9A84C 70%, #A07830 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {letter}
              </motion.span>
            ))}
          </motion.div>
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.0 }}
          className="font-cormorant text-lg sm:text-2xl md:text-3xl text-[rgba(255,255,255,0.45)] italic font-light mt-6 max-w-xl leading-relaxed"
        >
          Real Estate Investor. Entrepreneur. Builder of Empires.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          <a
            href="#ventures"
            className="w-full sm:w-auto text-center bg-[#C9A84C] text-black font-mono text-[11px] tracking-[0.25em] uppercase px-10 py-4 hover:bg-[#E8C97A] transition-colors duration-300"
          >
            View Ventures
          </a>
          <a
            href="#about"
            className="w-full sm:w-auto text-center border border-[rgba(255,255,255,0.15)] text-[rgba(255,255,255,0.6)] font-mono text-[11px] tracking-[0.25em] uppercase px-10 py-4 hover:border-[rgba(201,168,76,0.4)] hover:text-[#C9A84C] transition-all duration-300"
          >
            My Story
          </a>
          <a
            href="https://linktr.ee/ihustlebro"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto text-center border border-[rgba(201,168,76,0.3)] text-[rgba(201,168,76,0.7)] font-mono text-[11px] tracking-[0.25em] uppercase px-10 py-4 hover:border-[rgba(201,168,76,0.7)] hover:text-[#C9A84C] transition-all duration-300"
          >
            All Links ↗
          </a>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="flex flex-wrap justify-center gap-6 sm:gap-10 mt-14"
        >
          {[
            { v: "$10M+", l: "Real Estate" },
            { v: "500+", l: "Deals Closed" },
            { v: "60+", l: "Rentals" },
            { v: "10M+", l: "Views" },
          ].map((s) => (
            <div key={s.l} className="flex flex-col items-center gap-1">
              <span className="font-bebas text-2xl sm:text-3xl text-[#C9A84C] tracking-wide">{s.v}</span>
              <span className="font-mono text-[8px] sm:text-[9px] tracking-[0.25em] sm:tracking-[0.3em] text-[rgba(255,255,255,0.3)] uppercase">{s.l}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[9px] tracking-[0.4em] text-[rgba(255,255,255,0.2)] uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-[rgba(201,168,76,0.5)] to-transparent" />
      </motion.div>
    </section>
  );
}

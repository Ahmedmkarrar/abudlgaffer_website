"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { FEATURED_VIDEO } from "@/lib/constants";

export default function YouTubeSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [playing, setPlaying] = useState(false);

  return (
    <section
      id="youtube"
      ref={ref}
      className="relative w-full py-32 px-6 md:px-16 bg-[#080808] overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(201,168,76,0.2)] to-transparent" />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 50% 50%, rgba(201,168,76,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto">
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
              Watch The Process
            </span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#C9A84C]" />
          </div>
          <h2 className="font-bebas text-[clamp(48px,8vw,100px)] leading-none tracking-wide text-center text-white">
            Latest on{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, #C9A84C 0%, #E8C97A 50%, #A07830 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              YouTube
            </span>
          </h2>
          <p className="font-cormorant text-[clamp(16px,1.5vw,20px)] text-[rgba(255,255,255,0.4)] italic text-center max-w-xl">
            No filters. No BS. Just the raw reality of building an empire from Chicago.
          </p>
        </motion.div>

        {/* Featured video */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.97 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative group"
        >
          <div className="relative border border-[rgba(201,168,76,0.2)] hover:border-[rgba(201,168,76,0.4)] transition-colors duration-500 overflow-hidden">
            <div className="aspect-video w-full bg-[#0D0D0D] relative">
              {playing ? (
                <iframe
                  src={`https://www.youtube.com/embed/${FEATURED_VIDEO.id}?autoplay=1&rel=0&modestbranding=1&color=white`}
                  title={FEATURED_VIDEO.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              ) : (
                <>
                  {/* Thumbnail */}
                  <Image
                    src={FEATURED_VIDEO.thumbnail}
                    alt={FEATURED_VIDEO.title}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/25 transition-colors duration-400" />
                  {/* Play button */}
                  <button
                    onClick={() => setPlaying(true)}
                    className="absolute inset-0 flex items-center justify-center group/play"
                    aria-label="Play video"
                  >
                    <div className="relative flex items-center justify-center w-20 h-20 rounded-full border-2 border-[rgba(201,168,76,0.7)] bg-[rgba(0,0,0,0.6)] group-hover/play:bg-[rgba(201,168,76,0.15)] group-hover/play:border-[#C9A84C] group-hover/play:scale-110 transition-all duration-300">
                      <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-[#C9A84C] border-b-[12px] border-b-transparent ml-2" />
                      {/* Ripple */}
                      <div className="absolute inset-0 rounded-full border border-[rgba(201,168,76,0.3)] scale-125 opacity-0 group-hover/play:opacity-100 transition-opacity duration-300" />
                    </div>
                  </button>
                  {/* Video title overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-mono text-[10px] tracking-[0.3em] text-[#C9A84C] uppercase">
                        Featured
                      </span>
                    </div>
                    <p className="font-bebas text-[clamp(18px,2.5vw,30px)] text-white tracking-wide leading-tight">
                      {FEATURED_VIDEO.title}
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </motion.div>

        {/* Channel CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-8 mt-8 border border-[rgba(201,168,76,0.1)] hover:border-[rgba(201,168,76,0.25)] transition-colors duration-400 p-8"
        >
          <div className="flex items-center gap-5">
            {/* Channel avatar placeholder */}
            <div className="w-14 h-14 rounded-full border-2 border-[rgba(201,168,76,0.4)] flex items-center justify-center bg-[#141414] shrink-0">
              <span
                className="font-bebas text-xl tracking-wider"
                style={{
                  background: "linear-gradient(135deg, #C9A84C, #E8C97A)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                AG
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-bebas text-2xl tracking-wider text-white">
                @IHUSTLEBRO
              </span>
              <span className="font-mono text-xs tracking-[0.2em] text-[rgba(255,255,255,0.35)] uppercase">
                Real estate · Entrepreneurship · Daily vlogs
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <a
              href="https://youtube.com/@ihustlebro"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[#C9A84C] hover:bg-[#E8C97A] text-black font-mono text-xs tracking-[0.25em] uppercase px-8 py-4 transition-colors duration-300"
            >
              <div className="w-0 h-0 border-t-[5px] border-t-transparent border-l-[8px] border-l-black border-b-[5px] border-b-transparent" />
              Subscribe
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

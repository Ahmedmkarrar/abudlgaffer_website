"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

// Confirmed real videos from @ihustlebro YouTube channel
const CLIPS = [
  {
    id: "1wZtZtsGSzg",
    title: "How I Made $200,000 Fixing and Flipping Real Estate",
    tag: "Fix & Flip",
    thumbnail: "https://i.ytimg.com/vi/1wZtZtsGSzg/hqdefault.jpg",
    type: "video" as const,
  },
  {
    id: "YIocxnVFoA0",
    title: "The Real Estate Blueprint to Financial Freedom | My Proven Wholesaling Formula",
    tag: "Wholesaling",
    thumbnail: "https://i.ytimg.com/vi/YIocxnVFoA0/hqdefault.jpg",
    type: "video" as const,
  },
  {
    id: "channel",
    title: "Elite Flippers — Learn Wholesaling Step by Step",
    tag: "Education",
    thumbnail: "https://ugc.production.linktr.ee/595f4c0b-e43a-4fe5-a985-4bcf7c10e301_IMG-1314.jpeg",
    type: "link" as const,
    href: "https://eliteflippers.com/home",
  },
  {
    id: "channel2",
    title: "More Videos on @ihustlebro YouTube Channel",
    tag: "YouTube",
    thumbnail: "https://ugc.production.linktr.ee/f8b6ba6a-20d4-44db-b262-6976b9665139_IMG-5577.jpeg",
    type: "link" as const,
    href: "https://youtube.com/@ihustlebro",
  },
];

function ClipCard({ clip, index }: { clip: (typeof CLIPS)[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [playing, setPlaying] = useState(false);

  const isVideo = clip.type === "video";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.215, 0.61, 0.355, 1] as [number,number,number,number] }}
      className="group relative bg-[#0D0D0D] border border-[#1E1E1E] hover:border-[rgba(201,168,76,0.3)] overflow-hidden transition-all duration-400 venture-card"
    >
      <div className="aspect-video relative overflow-hidden">
        {isVideo && playing ? (
          <iframe
            src={`https://www.youtube.com/embed/${clip.id}?autoplay=1&rel=0&modestbranding=1`}
            title={clip.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        ) : (
          <>
            <Image
              src={clip.thumbnail}
              alt={clip.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              unoptimized
            />
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors duration-400" />

            {isVideo ? (
              <button
                onClick={() => setPlaying(true)}
                aria-label={`Play: ${clip.title}`}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-full border border-[rgba(201,168,76,0.6)] bg-black/60 group-hover:bg-[rgba(201,168,76,0.15)] group-hover:border-[#C9A84C] group-hover:scale-110 transition-all duration-300">
                  <div className="w-0 h-0 border-t-[7px] border-t-transparent border-l-[12px] border-l-[#C9A84C] border-b-[7px] border-b-transparent ml-1" />
                </div>
              </button>
            ) : (
              <a
                href={"href" in clip ? clip.href : "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 flex items-center justify-center"
                aria-label={clip.title}
              >
                <div className="flex items-center justify-center w-12 h-12 border border-[rgba(201,168,76,0.5)] bg-black/60 group-hover:bg-[rgba(201,168,76,0.15)] group-hover:border-[#C9A84C] group-hover:scale-110 transition-all duration-300">
                  <span className="text-[#C9A84C] font-mono text-sm font-bold group-hover:text-[#E8C97A] transition-colors">↗</span>
                </div>
              </a>
            )}

            {/* Tag */}
            <div className="absolute top-3 left-3">
              <span className="font-mono text-[9px] tracking-[0.3em] text-[#C9A84C] uppercase bg-black/70 px-2 py-1 border border-[rgba(201,168,76,0.3)]">
                {clip.tag}
              </span>
            </div>
          </>
        )}
      </div>

      {/* Caption */}
      <div className="p-4">
        <p className="font-cormorant text-sm sm:text-base text-[rgba(255,255,255,0.7)] group-hover:text-white transition-colors duration-300 leading-snug line-clamp-2">
          {clip.title}
        </p>
        {!isVideo && (
          <span className="font-mono text-[9px] tracking-[0.2em] text-[rgba(201,168,76,0.5)] uppercase mt-2 block group-hover:text-[#C9A84C] transition-colors">
            {"href" in clip && clip.href?.includes("youtube") ? "Watch on YouTube →" : "Visit Site →"}
          </span>
        )}
      </div>

      <div className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full bg-gradient-to-r from-[#C9A84C] to-transparent transition-all duration-600" />
    </motion.div>
  );
}

export default function MediaSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="media"
      className="relative w-full py-24 sm:py-32 px-5 sm:px-8 md:px-16 bg-[#0A0A0A] overflow-hidden"
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[rgba(201,168,76,0.15)] to-transparent" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div ref={ref} className="flex flex-col items-center gap-4 mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4"
          >
            <div className="w-8 sm:w-12 h-px bg-gradient-to-r from-transparent to-[#C9A84C]" />
            <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.35em] text-[#C9A84C] uppercase">
              Highlights &amp; Clips
            </span>
            <div className="w-8 sm:w-12 h-px bg-gradient-to-l from-transparent to-[#C9A84C]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-bebas text-[clamp(40px,7vw,100px)] leading-none tracking-wide text-center text-white"
          >
            The{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #C9A84C 0%, #E8C97A 50%, #A07830 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Reel
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-cormorant text-lg sm:text-xl text-[rgba(255,255,255,0.4)] italic text-center max-w-xl"
          >
            10M+ views. Real content. Real results.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CLIPS.map((clip, i) => (
            <ClipCard key={clip.id} clip={clip} index={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex justify-center mt-10"
        >
          <a
            href="https://youtube.com/@ihustlebro"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 border border-[rgba(201,168,76,0.25)] hover:border-[rgba(201,168,76,0.6)] px-8 sm:px-10 py-4 transition-all duration-400 hover:bg-[rgba(201,168,76,0.04)]"
          >
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.3em] text-[rgba(201,168,76,0.7)] uppercase group-hover:text-[#E8C97A] transition-colors duration-300">
              See All Videos on YouTube
            </span>
            <span className="font-mono text-[#C9A84C] text-sm group-hover:translate-x-1 transition-transform duration-300">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

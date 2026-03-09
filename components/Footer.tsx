"use client";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-[#060606] border-t border-[rgba(201,168,76,0.1)] overflow-hidden">
      {/* Top glow line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(201,168,76,0.4)] to-transparent" />

      {/* Background text */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 font-bebas text-[18vw] leading-none select-none pointer-events-none whitespace-nowrap"
        style={{ color: "rgba(255,255,255,0.015)" }}
      >
        IHUSTLEBRO
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-16 py-20">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <span className="font-bebas text-5xl tracking-widest text-white leading-none">
                ABDULLAH
              </span>
              <span
                className="font-bebas text-5xl tracking-widest leading-none"
                style={{
                  background: "linear-gradient(135deg, #C9A84C 0%, #E8C97A 50%, #A07830 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                GHAFFAR
              </span>
            </div>
            <p className="font-cormorant text-base italic text-[rgba(255,255,255,0.35)] leading-relaxed max-w-xs">
              Serial Entrepreneur. Real Estate Investor. Building an empire in Chicago, one deal at a time.
            </p>
            <span className="font-mono text-[10px] tracking-[0.3em] text-[rgba(201,168,76,0.5)] uppercase">
              @ihustlebro
            </span>
          </div>

          {/* Quick links */}
          <div className="flex flex-col gap-5">
            <span className="font-mono text-[10px] tracking-[0.35em] text-[rgba(201,168,76,0.5)] uppercase">
              Navigate
            </span>
            <div className="flex flex-col gap-3">
              {[
                { label: "About", href: "#about" },
                { label: "Stats", href: "#stats" },
                { label: "Ventures", href: "#ventures" },
                { label: "YouTube", href: "#youtube" },
                { label: "Connect", href: "#connect" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="nav-link font-cormorant text-lg text-[rgba(255,255,255,0.45)] hover:text-[#C9A84C] transition-colors duration-300 w-fit"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Businesses */}
          <div className="flex flex-col gap-5">
            <span className="font-mono text-[10px] tracking-[0.35em] text-[rgba(201,168,76,0.5)] uppercase">
              Businesses
            </span>
            <div className="flex flex-col gap-3">
              {[
                { label: "Wholesaling Team", href: "https://abdullahghaffarstea0bb23.myclickfunnels.com/applypage" },
                { label: "AK Callers", href: "https://akcallers.com" },
                { label: "REsimpli CRM", href: "https://resimpli.com/ihustlebro" },
                { label: "Homerun Equity", href: "https://homerunequity.com" },
                { label: "YouTube Channel", href: "https://youtube.com/@ihustlebro" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-link font-cormorant text-lg text-[rgba(255,255,255,0.45)] hover:text-[#C9A84C] transition-colors duration-300 w-fit"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[rgba(201,168,76,0.15)] to-transparent mb-8" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-mono text-[10px] tracking-[0.25em] text-[rgba(255,255,255,0.2)] uppercase">
            © {year} Abdullah Ghaffar. All rights reserved.
          </span>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-[rgba(201,168,76,0.4)]" />
            <span className="font-mono text-[10px] tracking-[0.25em] text-[rgba(255,255,255,0.2)] uppercase">
              Chicago, Illinois
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

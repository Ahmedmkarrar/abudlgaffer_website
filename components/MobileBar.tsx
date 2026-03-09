"use client";

export default function MobileBar() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#0A0A0A]/95 backdrop-blur-md border-t border-[rgba(201,168,76,0.15)]">
      <div className="flex items-center justify-around px-2 py-3">
        {[
          { label: "Home", href: "#hero", icon: "⌂" },
          { label: "About", href: "#about", icon: "◎" },
          { label: "Ventures", href: "#ventures", icon: "◈" },
          { label: "Links", href: "#links", icon: "↗" },
          { label: "Connect", href: "#connect", icon: "⊕" },
        ].map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="flex flex-col items-center gap-1 px-3 py-1 group"
          >
            <span className="text-base text-[rgba(201,168,76,0.5)] group-hover:text-[#C9A84C] transition-colors duration-300 leading-none">
              {item.icon}
            </span>
            <span className="font-mono text-[8px] tracking-[0.15em] text-[rgba(255,255,255,0.3)] uppercase group-hover:text-[rgba(201,168,76,0.7)] transition-colors duration-300">
              {item.label}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

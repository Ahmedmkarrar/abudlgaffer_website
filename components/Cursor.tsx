"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const [isPointer, setIsPointer] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  const springConfig = { damping: 28, stiffness: 350, mass: 0.5 };
  const ringSpringConfig = { damping: 20, stiffness: 150, mass: 1 };

  const dotX = useSpring(cursorX, springConfig);
  const dotY = useSpring(cursorY, springConfig);
  const ringX = useSpring(cursorX, ringSpringConfig);
  const ringY = useSpring(cursorY, ringSpringConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const checkPointer = () => {
      const el = document.elementFromPoint(
        cursorX.get(),
        cursorY.get()
      );
      if (el) {
        const style = window.getComputedStyle(el);
        const isLink =
          el.tagName === "A" ||
          el.tagName === "BUTTON" ||
          style.cursor === "pointer";
        setIsPointer(isLink);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsHidden(true);
    const handleMouseEnter = () => setIsHidden(false);

    document.addEventListener("mousemove", moveCursor);
    document.addEventListener("mousemove", checkPointer);
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      document.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mousemove", checkPointer);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [cursorX, cursorY]);

  if (typeof window === "undefined") return null;

  return (
    <>
      {/* Outer ring — laggy follower */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          animate={{
            width: isPointer ? 56 : 36,
            height: isPointer ? 56 : 36,
            opacity: isHidden ? 0 : 1,
            borderColor: isPointer
              ? "rgba(201,168,76,0.9)"
              : "rgba(201,168,76,0.35)",
          }}
          transition={{ duration: 0.2 }}
          style={{ borderRadius: "50%", border: "1px solid rgba(201,168,76,0.35)" }}
        />
      </motion.div>

      {/* Inner dot — tight follow */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          animate={{
            width: isClicking ? 3 : isPointer ? 6 : 5,
            height: isClicking ? 3 : isPointer ? 6 : 5,
            opacity: isHidden ? 0 : 1,
            backgroundColor: "#C9A84C",
          }}
          transition={{ duration: 0.15 }}
          style={{ borderRadius: "50%", backgroundColor: "#C9A84C" }}
        />
      </motion.div>
    </>
  );
}

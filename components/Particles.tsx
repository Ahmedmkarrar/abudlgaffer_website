"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  opacitySpeed: number;
  life: number;
  maxLife: number;
}

interface ParticlesProps {
  count?: number;
  className?: string;
}

export default function Particles({ count = 60, className = "" }: ParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const createParticle = (): Particle => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -Math.random() * 0.4 - 0.1,
      size: Math.random() * 2 + 0.5,
      opacity: 0,
      opacitySpeed: Math.random() * 0.008 + 0.003,
      life: 0,
      maxLife: Math.random() * 300 + 150,
    });

    particlesRef.current = Array.from({ length: count }, createParticle).map(
      (p) => ({ ...p, life: Math.floor(Math.random() * p.maxLife) })
    );

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((p, i) => {
        p.life++;

        const halfLife = p.maxLife / 2;
        if (p.life < halfLife) {
          p.opacity = Math.min(p.opacity + p.opacitySpeed, 0.7);
        } else {
          p.opacity = Math.max(p.opacity - p.opacitySpeed * 0.5, 0);
        }

        if (p.life >= p.maxLife) {
          particlesRef.current[i] = createParticle();
          return;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;

        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2);
        gradient.addColorStop(0, `rgba(201, 168, 76, ${p.opacity})`);
        gradient.addColorStop(0.5, `rgba(232, 201, 122, ${p.opacity * 0.5})`);
        gradient.addColorStop(1, `rgba(201, 168, 76, 0)`);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 240, 180, ${p.opacity})`;
        ctx.fill();
      });

      animRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full ${className}`}
      style={{ pointerEvents: "none" }}
    />
  );
}

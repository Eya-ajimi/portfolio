"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  return <motion.div className="progress" style={{ scaleX }} />;
}

/** Soft light that follows the pointer over cards */
export function Spotlight() {
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const card = (e.target as Element).closest<HTMLElement>(".project-card,.skill-card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return null;
}

export function NeuralField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const S = 460;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = canvas.height = S * dpr;
    ctx.scale(dpr, dpr);
    const colors = ["#e3c08d", "#e8a0b4", "#a99bf0"];
    // points spread evenly on a sphere
    const nodes = Array.from({ length: 80 }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / 80;
      const r = Math.sqrt(1 - y * y);
      return { x: r * Math.cos(i * 2.4), y, z: r * Math.sin(i * 2.4) };
    });
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let px = 0, py = 0, frame = 0;
    const move = (e: PointerEvent) => {
      px = e.clientX / window.innerWidth - 0.5;
      py = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", move);
    const draw = (t: number) => {
      const a = t * 0.00018 + px * 1.6, b = 0.3 + py * 0.9;
      const pts = nodes.map((n) => {
        const x = n.x * Math.cos(a) - n.z * Math.sin(a);
        const z = n.x * Math.sin(a) + n.z * Math.cos(a);
        const y = n.y * Math.cos(b) - z * Math.sin(b);
        const depth = (n.y * Math.sin(b) + z * Math.cos(b) + 1.6) / 2.6;
        return { x: S / 2 + x * 185, y: S / 2 + y * 185, depth };
      });
      ctx.clearRect(0, 0, S, S);
      pts.forEach((p, i) => {
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d > 75) continue;
          ctx.globalAlpha = (1 - d / 75) * p.depth * 0.55;
          ctx.strokeStyle = colors[i % 3];
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
        ctx.globalAlpha = p.depth;
        ctx.fillStyle = colors[i % 3];
        ctx.beginPath(); ctx.arc(p.x, p.y, 1 + p.depth * 2.5, 0, 7); ctx.fill();
      });
      if (!still) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
    };
  }, []);
  return <canvas ref={ref} className="neural" aria-hidden="true" />;
}

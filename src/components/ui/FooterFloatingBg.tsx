"use client";

import { motion } from "framer-motion";

const floatingParticles = [
  { left: "6%", top: "18%", size: 6, duration: 9, delay: 0, dx: 18, dy: -28 },
  { left: "14%", top: "68%", size: 4, duration: 11, delay: 1.2, dx: -14, dy: -34 },
  { left: "24%", top: "35%", size: 8, duration: 13, delay: 0.5, dx: 22, dy: -24 },
  { left: "34%", top: "78%", size: 5, duration: 10, delay: 2.1, dx: -18, dy: -30 },
  { left: "44%", top: "22%", size: 7, duration: 12, delay: 0.8, dx: 16, dy: -26 },
  { left: "54%", top: "62%", size: 4, duration: 9.5, delay: 1.7, dx: -20, dy: -32 },
  { left: "63%", top: "28%", size: 6, duration: 14, delay: 0.3, dx: 24, dy: -22 },
  { left: "72%", top: "74%", size: 8, duration: 11.5, delay: 1.5, dx: -16, dy: -36 },
  { left: "82%", top: "20%", size: 5, duration: 10.5, delay: 2.4, dx: 14, dy: -28 },
  { left: "91%", top: "58%", size: 7, duration: 12.5, delay: 0.9, dx: -22, dy: -30 },
  { left: "18%", top: "48%", size: 5, duration: 13.5, delay: 1.9, dx: 12, dy: -24 },
  { left: "68%", top: "46%", size: 4, duration: 10, delay: 0.4, dx: -12, dy: -26 },
];

const floatingShapes = [
  { left: "10%", top: "26%", size: 44, rotate: 45, duration: 16, delay: 0, type: "square" },
  { left: "38%", top: "55%", size: 56, rotate: -30, duration: 19, delay: 1.5, type: "ring" },
  { left: "66%", top: "18%", size: 38, rotate: 60, duration: 15, delay: 0.7, type: "square" },
  { left: "86%", top: "64%", size: 52, rotate: -45, duration: 18, delay: 2, type: "ring" },
];

export default function FooterFloatingBg() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Glowing Floating Particles */}
      {floatingParticles.map((p, idx) => (
        <motion.span
          key={`particle-${idx}`}
          className="absolute rounded-full bg-[#22C55E]"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            boxShadow: "0 0 12px rgba(34, 197, 94, 0.7)",
          }}
          initial={{ opacity: 0.2, x: 0, y: 0, scale: 0.9 }}
          animate={{
            opacity: [0.15, 0.55, 0.15],
            x: [0, p.dx, 0],
            y: [0, p.dy, 0],
            scale: [0.9, 1.25, 0.9],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Translucent Floating Geometric Tech Rings & Squares */}
      {floatingShapes.map((s, idx) => (
        <motion.div
          key={`shape-${idx}`}
          className={`absolute ${
            s.type === "ring"
              ? "rounded-full border border-[#22C55E]/20"
              : "rounded-xl border border-white/10 bg-[#16A34A]/[0.04]"
          }`}
          style={{
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
          }}
          initial={{ opacity: 0.25, y: 0, rotate: 0 }}
          animate={{
            opacity: [0.2, 0.45, 0.2],
            y: [0, -24, 0],
            rotate: [0, s.rotate, 0],
          }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

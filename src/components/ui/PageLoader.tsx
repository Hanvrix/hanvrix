"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function PageLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Only show on first visit per session — not on every route change
    const hasLoaded = sessionStorage.getItem("hanvrix_loaded");
    if (hasLoaded) {
      setLoading(false);
      return;
    }

    const timer = setTimeout(() => {
      setLoading(false);
      sessionStorage.setItem("hanvrix_loaded", "true");
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0B0F17]"
          style={{ backgroundImage: "url('/images/heroBG.png')", backgroundSize: "cover", backgroundPosition: "center" }}
        >
          {/* Dark overlay on top of bg image */}
          <div className="absolute inset-0 bg-black/70" />

          {/* Ambient green glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary-green/10 blur-[120px] rounded-full pointer-events-none" />

          {/* Center content */}
          <div className="relative z-10 flex flex-col items-center gap-8">

            {/* Logo + Spinner Ring wrapper */}
            <div className="relative flex items-center justify-center w-36 h-36">

              {/* Outer slow-pulse ring */}
              <motion.div
                animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 rounded-full border border-primary-green/30"
              />

              {/* Main spinning ring — green arc */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  border: "3px solid transparent",
                  borderTopColor: "#16A34A",
                  borderRightColor: "#16A34A50",
                  animation: "hanvrix-spin 1.1s linear infinite",
                }}
              />

              {/* Counter-rotating secondary thin ring */}
              <div
                className="absolute rounded-full"
                style={{
                  inset: "8px",
                  border: "1.5px solid transparent",
                  borderBottomColor: "#22C55E",
                  borderLeftColor: "#22C55E30",
                  animation: "hanvrix-spin-reverse 1.8s linear infinite",
                }}
              />

              {/* Logo container — glass card */}
              <div className="relative w-20 h-20 rounded-full bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center shadow-2xl">
                <Image
                  src="/logo.png"
                  alt="Hanvrix Logo"
                  width={52}
                  height={52}
                  className="w-13 h-13 object-contain select-none"
                  priority
                />
              </div>
            </div>

            {/* Brand name + loading text */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-center space-y-2"
            >
              <p className="text-white font-black text-2xl tracking-tighter select-none">
                HANVRIX<span className="text-primary-green">.</span>
              </p>

              {/* "Loading..." with animated dot trail */}
              <div className="flex items-center justify-center gap-1.5">
                <span className="text-gray-400 text-xs font-semibold tracking-[3px] uppercase select-none">
                  Loading
                </span>
                <span className="flex items-center gap-1 ml-0.5">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      animate={{ opacity: [0.2, 1, 0.2], y: [0, -3, 0] }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        delay: i * 0.18,
                        ease: "easeInOut",
                      }}
                      className="block w-1 h-1 rounded-full bg-primary-green"
                    />
                  ))}
                </span>
              </div>
            </motion.div>

          </div>

          {/* Inject keyframe CSS once */}
          <style>{`
            @keyframes hanvrix-spin {
              to { transform: rotate(360deg); }
            }
            @keyframes hanvrix-spin-reverse {
              to { transform: rotate(-360deg); }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

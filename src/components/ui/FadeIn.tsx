"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "down" | "left" | "right";
}

export const FadeIn = ({ children, delay = 0, className = "", direction = "up" }: FadeInProps) => {
  const directionOffset = {
    up: { y: 22, x: 0 },
    down: { y: -22, x: 0 },
    left: { x: 24, y: 0 },
    right: { x: -24, y: 0 },
  };

  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        ...directionOffset[direction] 
      }}
      whileInView={{ 
        opacity: 1, 
        x: 0, 
        y: 0,
      }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ 
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
        delay: delay, 
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

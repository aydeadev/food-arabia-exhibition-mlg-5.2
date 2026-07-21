"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Delay in seconds for staggering elements */
  delay?: number;
  /** Distance to travel upwards (kept subtle at 16px) */
  y?: number;
}

/**
 * Reveal — The standard scroll-triggered animation for Food Arabia.
 * Subtle, professional, triggers once, respects accessibility settings.
 */
export function Reveal({ children, className, delay = 0, y = 16 }: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ 
        opacity: 0, 
        y: shouldReduceMotion ? 0 : y 
      }}
      whileInView={{ 
        opacity: 1, 
        y: 0 
      }}
      viewport={{ 
        once: true, 
        margin: "-10% 0px -10% 0px" /* Triggers when 10% into the viewport */
      }}
      transition={{ 
        duration: 0.7, 
        delay, 
        ease: [0.22, 1, 0.36, 1] /* Smooth deceleration, zero bounce */
      }}
    >
      {children}
    </motion.div>
  );
}
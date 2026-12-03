"use client";

import React from "react";
import { motion } from "framer-motion";

interface ButterflyProps {
  size?: number;
  className?: string;
  delay?: number;
  flip?: boolean;
  reducedMotion?: boolean;
}

export function Butterfly({
  size = 34,
  className = "",
  delay = 0,
  flip = false,
  reducedMotion = false,
}: ButterflyProps) {
  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      animate={
        reducedMotion
          ? {}
          : {
              x: [0, flip ? -14 : 14, flip ? 6 : -6, 0],
              y: [0, -12, -4, 0],
              rotate: [flip ? -8 : 8, flip ? 8 : -8, flip ? -8 : 8],
            }
      }
      transition={{
        duration: 5.5,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 60 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={reducedMotion ? {} : { scaleX: [1, 0.72, 1] }}
        transition={{
          duration: 0.55,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        }}
      >
        <ellipse cx="19" cy="24" rx="13" ry="11" transform="rotate(-22 19 24)" fill="#FFFDF7" stroke="#D5B36B" strokeWidth="1.2" />
        <ellipse cx="41" cy="24" rx="13" ry="11" transform="rotate(22 41 24)" fill="#FFFDF7" stroke="#D5B36B" strokeWidth="1.2" />
        <ellipse cx="22" cy="37" rx="9" ry="8" transform="rotate(18 22 37)" fill="#CADDF5" stroke="#A5BBD4" strokeWidth="1" />
        <ellipse cx="38" cy="37" rx="9" ry="8" transform="rotate(-18 38 37)" fill="#CADDF5" stroke="#A5BBD4" strokeWidth="1" />
        <rect x="28.5" y="20" width="3" height="20" rx="1.5" fill="#D5B36B" />
        <path d="M29 21 Q25 14 22 13 M31 21 Q35 14 38 13" stroke="#D5B36B" strokeWidth="1.4" strokeLinecap="round" />
      </motion.svg>
    </motion.div>
  );
}

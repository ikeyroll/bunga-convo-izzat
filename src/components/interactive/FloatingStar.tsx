"use client";

import React, { useId } from "react";
import { motion } from "framer-motion";

interface FloatingStarProps {
  size?: number;
  smiling?: boolean;
  className?: string;
  delay?: number;
  reducedMotion?: boolean;
}

export function FloatingStar({
  size = 38,
  smiling = false,
  className = "",
  delay = 0,
  reducedMotion = false,
}: FloatingStarProps) {
  const gradId = useId();

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      animate={
        reducedMotion
          ? {}
          : {
              y: [0, -7, 0],
              rotate: [-6, 6, -6],
              scale: [1, 1.06, 1],
            }
      }
      transition={{
        duration: 3.4,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_4px_8px_rgba(213,179,107,0.35)]"
      >
        <defs>
          <radialGradient id={gradId} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFF5CC" />
            <stop offset="55%" stopColor="#F6D98E" />
            <stop offset="100%" stopColor="#DFB75F" />
          </radialGradient>
        </defs>
        <path
          d="M32 6 C35 6, 38 17, 41 20 C44 23, 56 23, 57 26 C58 29, 48 36, 47 40 C46 44, 50 55, 47 57 C44 59, 36 52, 32 52 C28 52, 20 59, 17 57 C14 55, 18 44, 17 40 C16 36, 6 29, 7 26 C8 23, 20 23, 23 20 C26 17, 29 6, 32 6 Z"
          fill={`url(#${gradId})`}
        />
        {smiling && (
          <g>
            <circle cx="26" cy="32" r="2.2" fill="#4A3628" />
            <circle cx="38" cy="32" r="2.2" fill="#4A3628" />
            <ellipse cx="22" cy="36" rx="2.6" ry="1.5" fill="#F29B9B" opacity="0.65" />
            <ellipse cx="42" cy="36" rx="2.6" ry="1.5" fill="#F29B9B" opacity="0.65" />
            <path
              d="M29 36 Q32 39.5 35 36"
              stroke="#4A3628"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        )}
      </svg>
    </motion.div>
  );
}

"use client";

import React from "react";
import { motion } from "framer-motion";

interface ProgressIndicatorProps {
  current: number;
  total: number;
}

export function ProgressIndicator({ current, total }: ProgressIndicatorProps) {
  return (
    <div
      aria-label={`Stage ${current + 1} of ${total}`}
      className="h-9 px-3 rounded-full bg-[#FFFDF7]/80 backdrop-blur-md border border-[#FFFDF7] shadow-[0_6px_16px_rgba(48,58,72,0.12)] flex items-center gap-1.5"
    >
      {Array.from({ length: total }).map((_, i) => {
        const active = i === current;
        const done = i < current;
        return (
          <motion.span
            key={i}
            className="rounded-full block"
            animate={{
              width: active ? 18 : 7,
              height: 7,
              backgroundColor: active
                ? "#D5B36B"
                : done
                ? "#A5BBD4"
                : "rgba(48, 58, 72, 0.2)",
            }}
            transition={{ type: "spring", stiffness: 360, damping: 24 }}
          />
        );
      })}
    </div>
  );
}

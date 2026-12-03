"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import type { FlowerType } from "@/config/graduation";
import { SPRING_BOUNCY } from "@/lib/animations";

interface InteractiveFlowerProps {
  type: FlowerType;
  label: string;
  collected?: boolean;
  size?: number;
  swayDuration?: number;
  swayDelay?: number;
  reducedMotion?: boolean;
  onCollect?: (e: React.MouseEvent | React.KeyboardEvent) => void;
}

const FLOWER_ASSET_MAP: Record<FlowerType, string> = {
  sunflower: "/assets/flowers/sunflower.webp",
  "white-daisy": "/assets/flowers/white-daisy.webp",
  "blue-hydrangea": "/assets/flowers/blue-hydrangea.webp",
  "white-tulip": "/assets/flowers/white-tulip.webp",
  "cream-blossom": "/assets/flowers/cream-blossom.webp",
};

/** Optical scale compensation so all 5 flowers appear identical in visual weight */
const FLOWER_OPTICAL_SCALE: Record<FlowerType, number> = {
  sunflower: 1.0,
  "white-daisy": 1.04,
  "blue-hydrangea": 1.04,
  "white-tulip": 1.18,
  "cream-blossom": 1.0,
};

export function InteractiveFlower({
  type,
  label,
  collected = false,
  size = 78,
  swayDuration = 3.8,
  swayDelay = 0,
  reducedMotion = false,
  onCollect,
}: InteractiveFlowerProps) {
  const [blooming, setBlooming] = useState(false);

  const handleTrigger = (e: React.MouseEvent | React.KeyboardEvent) => {
    if (collected) return;
    setBlooming(true);
    onCollect?.(e);
  };

  return (
    <motion.button
      type="button"
      onClick={handleTrigger}
      disabled={collected}
      aria-label={`Collect ${label}`}
      className="relative flex flex-col items-center justify-center min-w-[56px] min-h-[56px] p-1 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B36B] cursor-pointer"
      initial={{ scale: 0.7, opacity: 0 }}
      animate={
        collected
          ? { scale: 0, opacity: 0, y: 70 }
          : blooming
          ? { scale: 1.32, rotate: [0, -10, 10, 0] }
          : reducedMotion
          ? { scale: 1, opacity: 1 }
          : {
              scale: 1,
              opacity: 1,
              rotate: [-4, 4, -4],
              y: [0, -6, 0],
            }
      }
      whileHover={collected ? undefined : { scale: 1.12 }}
      whileTap={collected ? undefined : { scale: 0.9 }}
      transition={
        collected
          ? { duration: 0.45, ease: "backIn" }
          : blooming
          ? { duration: 0.42, ease: "easeOut" }
          : {
              scale: SPRING_BOUNCY,
              opacity: { duration: 0.4 },
              rotate: {
                duration: swayDuration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: swayDelay,
              },
              y: {
                duration: swayDuration * 0.85,
                repeat: Infinity,
                ease: "easeInOut",
                delay: swayDelay,
              },
            }
      }
    >
      {!collected && (
        <span
          aria-hidden="true"
          className="absolute inset-1 rounded-full bg-[#FFFDF7]/60 blur-md pointer-events-none"
        />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={FLOWER_ASSET_MAP[type]}
        alt={label}
        width={size}
        height={size}
        draggable={false}
        style={{
          width: size,
          height: size,
          transform: `scale(${FLOWER_OPTICAL_SCALE[type]})`,
        }}
        className="relative z-10 object-contain drop-shadow-[0_10px_14px_rgba(48,58,72,0.22)]"
      />
    </motion.button>
  );
}

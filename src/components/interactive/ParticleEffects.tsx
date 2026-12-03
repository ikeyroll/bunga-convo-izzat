"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";

export interface SparkleBurst {
  id: number;
  x: number;
  y: number;
}

interface ParticleEffectsProps {
  bursts: SparkleBurst[];
  reducedMotion?: boolean;
}

const PARTICLE_ANGLES = [0, 60, 120, 180, 240, 300];
const PARTICLE_COLORS = ["#F6D98E", "#FFFDF7", "#CADDF5", "#D5B36B"];

export function ParticleEffects({
  bursts,
  reducedMotion = false,
}: ParticleEffectsProps) {
  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      <AnimatePresence>
        {bursts.map((burst) => (
          <div
            key={burst.id}
            className="absolute"
            style={{ left: burst.x, top: burst.y }}
          >
            {PARTICLE_ANGLES.map((angle, idx) => {
              const rad = (angle * Math.PI) / 180;
              const dist = 28 + (idx % 2) * 14;
              const dx = Math.cos(rad) * dist;
              const dy = Math.sin(rad) * dist;
              const color = PARTICLE_COLORS[idx % PARTICLE_COLORS.length];
              return (
                <motion.svg
                  key={angle}
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  className="absolute -left-2 -top-2"
                  initial={{ x: 0, y: 0, scale: 0.4, opacity: 1, rotate: 0 }}
                  animate={{
                    x: dx,
                    y: dy,
                    scale: [0.6, 1.15, 0],
                    opacity: [1, 0.9, 0],
                    rotate: 90,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.62, ease: "easeOut" }}
                >
                  <path
                    d="M8 1 L10 6 L15 8 L10 10 L8 15 L6 10 L1 8 L6 6 Z"
                    fill={color}
                  />
                </motion.svg>
              );
            })}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}

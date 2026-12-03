"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { ArrowRight } from "lucide-react";
import { GRADUATION_CONFIG } from "@/config/graduation";
import { GraduateCharacter } from "@/components/interactive/GraduateCharacter";
import { FloatingStar } from "@/components/interactive/FloatingStar";
import type { SoundEffectName } from "@/lib/soundEngine";

interface CollectibleRevealProps {
  onContinue: () => void;
  onPlaySfx: (name: SoundEffectName, variant?: number) => void;
  onSparkle: (x: number, y: number) => void;
  reducedMotion?: boolean;
}

export function CollectibleReveal({
  onContinue,
  onPlaySfx,
  onSparkle,
  reducedMotion = false,
}: CollectibleRevealProps) {
  useEffect(() => {
    if (reducedMotion) return;
    const timer = setTimeout(() => {
      confetti({
        particleCount: 55,
        spread: 72,
        origin: { y: 0.56 },
        colors: ["#F6D98E", "#FFFDF7", "#CADDF5", "#D5B36B", "#91AA8A"],
        disableForReducedMotion: true,
      });
    }, 320);
    return () => clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <div className="relative flex-1 w-full flex flex-col items-center justify-between px-4 pb-5 pt-1 min-h-0">
      {/* Collectible Header: SECRET RARE + Diploma Graduate Edition */}
      <motion.header
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="flex flex-col items-center text-center z-10 shrink-0"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-gradient-to-r from-[#F6D98E] via-[#FFF2C6] to-[#F6D98E] border-2 border-[#FFFDF7] shadow-[0_6px_16px_rgba(213,179,107,0.35)]">
          <span className="text-[#8C6A2E] text-xs" aria-hidden="true">★</span>
          <span className="font-display text-sm font-bold tracking-[0.14em] text-[#303A48]">
            {GRADUATION_CONFIG.recipient.revealTitle}
          </span>
          <span className="text-[#8C6A2E] text-xs" aria-hidden="true">★</span>
        </div>

        <p className="mt-1.5 font-display text-[15px] font-semibold text-[#303A48]/85 drop-shadow-[0_1px_4px_rgba(255,253,247,0.9)]">
          {GRADUATION_CONFIG.recipient.revealSubtitle}
        </p>
      </motion.header>

      {/* Center Stage: Golden Glow + Emerging Graduate Collectible on Pedestal */}
      <div className="relative flex-1 w-full flex flex-col items-center justify-center min-h-0">
        {/* Radiant Golden Light Halo behind the character */}
        <motion.div
          aria-hidden="true"
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="pointer-events-none absolute w-80 h-80 rounded-full blur-2xl"
          style={{
            background:
              "radial-gradient(circle, rgba(255,250,224,0.95) 0%, rgba(246,217,142,0.5) 45%, rgba(202,221,245,0) 76%)",
          }}
        />

        {/* Floating decorative stars */}
        <FloatingStar
          size={32}
          className="absolute top-[12%] left-[12%]"
          delay={0.2}
          reducedMotion={reducedMotion}
        />
        <FloatingStar
          size={26}
          smiling
          className="absolute top-[18%] right-[10%]"
          delay={0.8}
          reducedMotion={reducedMotion}
        />

        {/* Rising Graduate Character */}
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { y: 58, scale: 0.72, opacity: 0 }}
          animate={{ y: 0, scale: 1, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 18,
            delay: 0.1,
          }}
          className="relative z-20"
        >
          <GraduateCharacter
            size={285}
            interactive
            onPlaySfx={onPlaySfx}
            onSparkle={onSparkle}
            reducedMotion={reducedMotion}
          />
        </motion.div>

        {/* Display Pedestal with Blooming Flowers */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.25 }}
          className="relative -mt-7 w-[276px] h-[48px] pointer-events-none z-10"
        >
          <svg viewBox="0 0 260 56" className="w-full h-full overflow-visible" fill="none">
            <ellipse cx="130" cy="46" rx="116" ry="12" fill="#303A48" fillOpacity="0.14" />
            <path
              d="M24 24 L24 34 C24 44, 72 50, 130 50 C188 50, 236 44, 236 34 L236 24 Z"
              fill="#E7D4A8"
            />
            <ellipse cx="130" cy="24" rx="106" ry="14" fill="#FFFDF7" stroke="#D5B36B" strokeWidth="2" />
          </svg>
        </motion.div>

        <p className="mt-1 text-xs font-semibold text-[#303A48]/65 tracking-wide">
          Tap him, his cap, or drag to tilt
        </p>
      </div>

      {/* Continue Button to Scene 4 (Flower Garden) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="relative z-20 shrink-0 pb-1"
      >
        <motion.button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onPlaySfx("pop", 1);
            onContinue();
          }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.95 }}
          className="min-h-[48px] px-7 py-3 rounded-full bg-gradient-to-b from-[#FFF3C4] via-[#F6D98E] to-[#E5BE66] border-2 border-[#FFFDF7] text-[#303A48] font-display font-semibold text-base shadow-[0_10px_22px_rgba(48,58,72,0.16)] inline-flex items-center gap-2.5 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFFDF7]"
        >
          <span>Collect flowers</span>
          <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
        </motion.button>
      </motion.div>
    </div>
  );
}

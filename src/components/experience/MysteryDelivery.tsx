"use client";

import React from "react";
import { motion } from "framer-motion";
import { GRADUATION_CONFIG } from "@/config/graduation";
import { MysteryBox } from "@/components/experience/MysteryBox";
import { Butterfly } from "@/components/interactive/Butterfly";

interface MysteryDeliveryProps {
  tapCount: number;
  isOpening: boolean;
  onBoxTap: (x?: number, y?: number) => void;
  reducedMotion?: boolean;
}

export function MysteryDelivery({
  tapCount,
  isOpening,
  onBoxTap,
  reducedMotion = false,
}: MysteryDeliveryProps) {
  return (
    <div className="relative flex-1 w-full flex flex-col items-center justify-between px-3 pb-4 pt-0.5 min-h-0">
      {/* Floating soft pink petals matching mockup */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-10">
        <motion.svg
          width="24"
          height="16"
          viewBox="0 0 24 16"
          className="absolute top-[19%] left-[7%] opacity-85"
          animate={reducedMotion ? {} : { y: [0, 8, 0], rotate: [-12, 6, -12] }}
          transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M2 10 C6 2, 18 1, 22 7 C18 14, 7 15, 2 10 Z" fill="#F9DCE0" />
        </motion.svg>
        <motion.svg
          width="26"
          height="18"
          viewBox="0 0 24 16"
          className="absolute top-[14%] right-[8%] opacity-85"
          animate={reducedMotion ? {} : { y: [0, 10, 0], rotate: [16, -6, 16] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        >
          <path d="M2 10 C6 2, 18 1, 22 7 C18 14, 7 15, 2 10 Z" fill="#F9DCE0" />
        </motion.svg>
        <motion.svg
          width="22"
          height="15"
          viewBox="0 0 24 16"
          className="absolute bottom-[25%] right-[6%] opacity-80"
          animate={reducedMotion ? {} : { y: [0, -7, 0], rotate: [-8, 12, -8] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 1.1 }}
        >
          <path d="M2 10 C6 2, 18 1, 22 7 C18 14, 7 15, 2 10 Z" fill="#F9DCE0" />
        </motion.svg>
      </div>

      {/* Decorative fluttering butterfly */}
      <Butterfly
        size={30}
        className="absolute top-[22%] right-[18%] z-10"
        delay={0.3}
        reducedMotion={reducedMotion}
      />

      {/* ================= TOP HEADER — 1:1 with Reference Mockup ================= */}
      <header className="relative flex flex-col items-center text-center z-20 shrink-0 w-full">
        {/* Mini graduation cap flanked by laurel sprigs */}
        <svg
          width="112"
          height="26"
          viewBox="0 0 112 26"
          fill="none"
          aria-hidden="true"
          className="mb-0.5 drop-shadow-[0_2px_4px_rgba(48,58,72,0.16)]"
        >
          {/* Left tiny sprig */}
          <path d="M32 19 Q24 16 18 9" stroke="#FFFDF7" strokeWidth="1.5" strokeLinecap="round" />
          <ellipse cx="22" cy="14" rx="3.2" ry="1.8" transform="rotate(-35 22 14)" fill="#FFFDF7" />
          <ellipse cx="26" cy="17" rx="3.2" ry="1.8" transform="rotate(-15 26 17)" fill="#FFFDF7" />
          {/* Center Graduation Cap */}
          <path d="M56 3 L74 10.5 L56 18 L38 10.5 Z" stroke="#FFFDF7" strokeWidth="2.1" fill="#FFFDF7" fillOpacity="0.18" strokeLinejoin="round" />
          <path d="M45 14 V20 Q56 24 67 20 V14" stroke="#FFFDF7" strokeWidth="2" fill="none" />
          <path d="M72 11.5 L73 21" stroke="#F6D98E" strokeWidth="2" strokeLinecap="round" />
          {/* Right tiny sprig */}
          <path d="M80 19 Q88 16 94 9" stroke="#FFFDF7" strokeWidth="1.5" strokeLinecap="round" />
          <ellipse cx="90" cy="14" rx="3.2" ry="1.8" transform="rotate(35 90 14)" fill="#FFFDF7" />
          <ellipse cx="86" cy="17" rx="3.2" ry="1.8" transform="rotate(15 86 17)" fill="#FFFDF7" />
        </svg>

        {/* Main 3D Cream-Gold Heading flanked by Golden Laurels */}
        <div className="relative inline-flex items-center justify-center px-7">
          {/* Left Golden Laurel Sprig */}
          <svg
            aria-hidden="true"
            width="28"
            height="54"
            viewBox="0 0 28 54"
            fill="none"
            className="absolute left-0 bottom-0.5 drop-shadow-sm"
          >
            <path d="M22 48 Q8 34 10 10" stroke="#F6D98E" strokeWidth="2" strokeLinecap="round" />
            <ellipse cx="9" cy="16" rx="5.5" ry="2.8" transform="rotate(-48 9 16)" fill="#FFF3C4" stroke="#D5B36B" strokeWidth="0.8" />
            <ellipse cx="8" cy="27" rx="6" ry="3" transform="rotate(-35 8 27)" fill="#F6D98E" stroke="#D5B36B" strokeWidth="0.8" />
            <ellipse cx="13" cy="38" rx="6" ry="3" transform="rotate(-22 13 38)" fill="#FFF3C4" stroke="#D5B36B" strokeWidth="0.8" />
          </svg>

          <h1 className="font-display title-3d-cream font-bold tracking-tight leading-[0.98] text-[clamp(2.25rem,9.8vw,2.9rem)]">
            A Special
            <br />
            Delivery
          </h1>

          {/* Right Golden Laurel Sprig */}
          <svg
            aria-hidden="true"
            width="28"
            height="54"
            viewBox="0 0 28 54"
            fill="none"
            className="absolute right-0 bottom-0.5 drop-shadow-sm"
          >
            <path d="M6 48 Q20 34 18 10" stroke="#F6D98E" strokeWidth="2" strokeLinecap="round" />
            <ellipse cx="19" cy="16" rx="5.5" ry="2.8" transform="rotate(48 19 16)" fill="#FFF3C4" stroke="#D5B36B" strokeWidth="0.8" />
            <ellipse cx="20" cy="27" rx="6" ry="3" transform="rotate(35 20 27)" fill="#F6D98E" stroke="#D5B36B" strokeWidth="0.8" />
            <ellipse cx="15" cy="38" rx="6" ry="3" transform="rotate(22 15 38)" fill="#FFF3C4" stroke="#D5B36B" strokeWidth="0.8" />
          </svg>
        </div>

        {/* Curved Forked-Tail Cream Ribbon Banner: "Diploma Edition" */}
        <div className="relative mt-2 inline-flex items-center justify-center">
          <svg
            aria-hidden="true"
            viewBox="0 0 240 34"
            className="w-[216px] h-[32px] drop-shadow-[0_6px_12px_rgba(48,58,72,0.14)]"
            fill="none"
          >
            <path
              d="M6 8 Q120 -2 234 8 L226 19 L234 30 Q120 20 6 30 L14 19 Z"
              fill="#FFFDF7"
              stroke="#E5CFA0"
              strokeWidth="1.8"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center gap-2 font-display text-[13.5px] font-bold tracking-wide text-[#5A4231]">
            <span className="text-[#D5B36B] text-[11px]" aria-hidden="true">★</span>
            {GRADUATION_CONFIG.recipient.editionLabel}
            <span className="text-[#D5B36B] text-[11px]" aria-hidden="true">★</span>
          </span>
        </div>

        {/* Personalized Recipient Pill: "For Khairol Izzat ♡" */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.45 }}
          className="mt-1.5 inline-flex items-center gap-1.5 px-3.5 py-0.5 rounded-full bg-[#FFFDF7]/85 border border-[#E5CFA0]/80 shadow-[0_4px_10px_rgba(48,58,72,0.1)]"
        >
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-[#8C6A2E]">
            For
          </span>
          <span className="font-note text-[16px] font-bold text-[#4A3628] leading-tight">
            {GRADUATION_CONFIG.recipient.shortName} ♡
          </span>
        </motion.div>
      </header>

      {/* ================= CENTERPIECE: Hero Mystery Box + Flanking Badges ================= */}
      <div className="relative w-full flex-1 flex items-center justify-center min-h-0">
        {/* Left Fluffy Cloud Speech Bubble: "Surprise Inside!" with Gift Icon */}
        <motion.div
          aria-hidden="true"
          animate={reducedMotion ? {} : { y: [0, -5, 0], rotate: [-4, -1, -4] }}
          transition={{ duration: 4.1, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-0.5 top-[4%] z-20 pointer-events-none"
        >
          <div className="relative px-3 py-2 rounded-[22px] bg-[#FFFDF7]/95 border-2 border-[#FFFDF7] shadow-[0_8px_18px_rgba(48,58,72,0.14)] flex flex-col items-center text-center">
            {/* Mini gift icon */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="mb-0.5">
              <rect x="4" y="10" width="16" height="10" rx="2" stroke="#7A5A3A" strokeWidth="1.8" fill="#FFF3C4" />
              <rect x="3" y="7" width="18" height="3.5" rx="1" stroke="#7A5A3A" strokeWidth="1.6" fill="#F6D98E" />
              <path d="M12 7 V20" stroke="#7A5A3A" strokeWidth="1.6" />
              <path d="M12 7 C10 3, 6 4, 8 7 M12 7 C14 3, 18 4, 16 7" stroke="#7A5A3A" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="font-display text-[11px] leading-[1.1] font-bold text-[#4A3628]">
              Surprise
              <br />
              Inside!
            </span>
            {/* Cute speech tail */}
            <span className="absolute -bottom-1.5 right-4 w-3 h-3 bg-[#FFFDF7] rotate-45 rounded-xs" />
          </div>
        </motion.div>

        {/* Right Scalloped Golden Seal Badge: "Limited Graduate Collectible" with Crown */}
        <motion.div
          aria-hidden="true"
          animate={reducedMotion ? {} : { y: [0, -5, 0], rotate: [4, 1, 4] }}
          transition={{
            duration: 4.4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.45,
          }}
          className="absolute right-0.5 top-[2%] z-20 pointer-events-none"
        >
          <div className="relative w-[78px] h-[78px] rounded-full bg-gradient-to-b from-[#FFF7DA] via-[#F9E2A2] to-[#E9C46C] border-[2.5px] border-[#FFFDF7] shadow-[0_8px_18px_rgba(48,58,72,0.16)] flex flex-col items-center justify-center text-center px-1.5">
            {/* Mini crown */}
            <svg width="16" height="11" viewBox="0 0 20 13" fill="none" className="mb-0.5">
              <path d="M2 11 L3.5 3.5 L7.5 7 L10 2 L12.5 7 L16.5 3.5 L18 11 Z" fill="#D5B36B" stroke="#8C6A2E" strokeWidth="1.2" strokeLinejoin="round" />
            </svg>
            <span className="font-display text-[9.5px] leading-[1.1] font-bold text-[#4A3628]">
              Limited
              <br />
              Graduate
              <br />
              Collectible
            </span>
            <span className="text-[8px] text-[#8C6A2E] leading-none mt-0.5">★</span>
          </div>
        </motion.div>

        <MysteryBox
          tapCount={tapCount}
          isOpening={isOpening}
          onTap={onBoxTap}
          reducedMotion={reducedMotion}
        />
      </div>

      {/* ================= BOTTOM GUIDANCE (NO "Tap to Begin" button!) ================= */}
      <div className="relative z-20 flex flex-col items-center gap-2 shrink-0 pb-1">
        {/* Glowing Double Upward Chevron Arrows with subtle side rays */}
        <motion.svg
          aria-hidden="true"
          width="66"
          height="24"
          viewBox="0 0 66 24"
          fill="none"
          animate={reducedMotion ? {} : { y: [0, -4, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="drop-shadow-[0_2px_8px_rgba(246,217,142,0.85)]"
        >
          {/* Side ray ticks */}
          <path d="M8 17 L14 14 M11 22 L16 20" stroke="#FFF3C4" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M58 17 L52 14 M55 22 L50 20" stroke="#FFF3C4" strokeWidth="2.2" strokeLinecap="round" />
          {/* Double upward chevron */}
          <path d="M24 13 L33 5 L42 13" stroke="#FFFDF7" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M24 21 L33 13 L42 21" stroke="#F6D98E" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </motion.svg>

        {/* Fluffy Cloud Callout with Tapping Hand Icon + Dynamic 3x Tap Instruction */}
        <motion.div
          key={tapCount}
          initial={{ scale: 0.93, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 420, damping: 22 }}
          className="relative px-6 py-3 rounded-[28px] bg-gradient-to-b from-[#FFFDF7] to-[#F7F0E2] border-2 border-[#FFFDF7] shadow-[0_10px_24px_rgba(48,58,72,0.15),0_2px_0_#E5CFA0] flex items-center gap-3.5"
        >
          {/* Cute Tapping Hand Icon with Golden Tap Rays */}
          <svg
            aria-hidden="true"
            width="34"
            height="34"
            viewBox="0 0 40 40"
            fill="none"
            className="shrink-0"
          >
            {/* Tap rays */}
            <path d="M16 5 V9 M9 9 L12 12 M23 9 L20 12 M6 16 H10" stroke="#F6D98E" strokeWidth="2.4" strokeLinecap="round" />
            {/* Hand pointer */}
            <path
              d="M16 12 C16 10.5, 19 10.5, 19 12 V21 L22 19.5 C23.5 18.8, 25 19.8, 25 21.2 V22 L27.5 21 C29 20.5, 30.2 21.5, 30.2 23 V28 C30.2 33, 26.5 36, 21.5 36 H18.5 C14.5 36, 12 33.5, 10.8 29.8 L8.8 24.5 C8.2 23, 9.5 21.5, 11.2 22.2 L16 24.2 V12 Z"
              fill="#FFFDF7"
              stroke="#5A4231"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>

          {/* Instruction Copy */}
          {isOpening ? (
            <p className="font-display text-[17px] font-bold text-[#4A3628]">
              Opening surprise...
            </p>
          ) : tapCount === 0 ? (
            <div className="text-left leading-tight">
              <p className="font-display text-[14px] font-semibold text-[#5A4231]">
                Tap the mystery box
              </p>
              <p className="mt-0.5 font-display text-[17px] font-bold text-[#4A3628] flex items-center gap-1.5">
                <span className="px-2 py-0.5 rounded-full bg-[#F6D98E]/80 text-[#4A3628] text-[15px]">
                  3x
                </span>
                <span>to open</span>
              </p>
            </div>
          ) : (
            <div className="text-left leading-tight">
              <p className="font-display text-[17px] font-bold text-[#4A3628]">
                {tapCount === 1 ? "Two more!" : "One more!"}
              </p>
              <p className="font-display text-[12px] font-semibold text-[#5A4231]/75">
                Keep tapping the box
              </p>
            </div>
          )}
        </motion.div>

        {/* Three Star-Shaped Progress Indicators */}
        <div
          className="flex items-center gap-3.5 pt-0.5"
          role="status"
          aria-label={`${tapCount} of 3 taps completed`}
        >
          {[0, 1, 2].map((index) => {
            const lit = index < tapCount;
            return (
              <motion.svg
                key={index}
                width="28"
                height="28"
                viewBox="0 0 32 32"
                animate={
                  lit
                    ? { scale: [1, 1.32, 1], rotate: [0, 12, 0] }
                    : { scale: 1, rotate: 0 }
                }
                transition={{ duration: 0.4 }}
                className="drop-shadow-sm"
              >
                <path
                  d="M16 3 L19.8 10.7 L28.3 11.9 L22.1 17.9 L23.6 26.4 L16 22.4 L8.4 26.4 L9.9 17.9 L3.7 11.9 L12.2 10.7 Z"
                  fill={lit ? "#F6D98E" : "#FFFDF7"}
                  fillOpacity={lit ? 1 : 0.72}
                  stroke={lit ? "#D5B36B" : "#A5BBD4"}
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </motion.svg>
            );
          })}
        </div>
      </div>
    </div>
  );
}

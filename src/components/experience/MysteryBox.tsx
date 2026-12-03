"use client";

import React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { GRADUATION_CONFIG } from "@/config/graduation";
import { FloatingStar } from "@/components/interactive/FloatingStar";

interface MysteryBoxProps {
  tapCount: number;
  isOpening: boolean;
  onTap: (x?: number, y?: number) => void;
  reducedMotion?: boolean;
}

export function MysteryBox({
  tapCount,
  isOpening,
  onTap,
  reducedMotion = false,
}: MysteryBoxProps) {
  const dragX = useMotionValue(0);
  const smoothDragX = useSpring(dragX, { stiffness: 220, damping: 20 });
  const tiltRotate = useTransform(smoothDragX, [-80, 80], [-8, 8]);
  const tiltY = useTransform(smoothDragX, [-80, 80], [-10, 10]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onTap(e.clientX, e.clientY);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      e.stopPropagation();
      onTap();
    }
  };

  const boxAnimate = isOpening
    ? {
        scale: [1, 1.12, 0.94, 1.16],
        rotate: [0, -7, 7, -5, 5, 0],
        y: [0, -14, -4],
        opacity: [1, 1, 0.85, 0],
      }
    : tapCount === 2
    ? {
        scale: [1, 0.9, 1.09, 0.97, 1],
        rotate: [0, -6, 6, -4, 3, 0],
        y: [0, 4, -10, 0],
      }
    : tapCount === 1
    ? {
        scale: [1, 0.92, 1.06, 1],
        rotate: [0, -4, 4, -2, 0],
        y: [0, 3, -6, 0],
      }
    : reducedMotion
    ? { y: 0 }
    : { y: [0, -7, 0] };

  const boxTransition =
    tapCount === 0 && !isOpening
      ? { duration: 3.6, repeat: Infinity, ease: "easeInOut" as const }
      : { duration: isOpening ? 0.72 : 0.46, ease: "easeOut" as const };

  return (
    <div className="relative flex flex-col items-center justify-center w-full max-w-[330px] mx-auto">
      {/* Peeking cute smiling star mascot behind box right side */}
      <motion.div
        aria-hidden="true"
        className="absolute right-[4%] top-[36%] z-0"
        animate={
          reducedMotion
            ? {}
            : {
                x: [0, 12, 12, 0],
                rotate: [0, 14, 14, 0],
              }
        }
        transition={{
          duration: 5.2,
          repeat: Infinity,
          repeatDelay: 1.6,
          ease: "easeInOut",
        }}
      >
        <FloatingStar size={44} smiling reducedMotion={reducedMotion} />
      </motion.div>

      {/* Main Interactive 3D Matte-Vinyl Mystery Box */}
      <div
        className="relative z-10 w-full flex flex-col items-center"
        style={{ perspective: 800 }}
        onPointerMove={(e) => {
          if (isOpening || e.buttons === 0) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const offset = e.clientX - (rect.left + rect.width / 2);
          dragX.set(Math.max(-80, Math.min(80, offset)));
        }}
        onPointerUp={() => dragX.set(0)}
        onPointerLeave={() => dragX.set(0)}
      >
        <motion.button
          type="button"
          onClick={handleClick}
          onKeyDown={handleKeyDown}
          disabled={isOpening}
          aria-label={`Mystery graduation gift box. ${
            3 - tapCount
          } taps remaining to open.`}
          style={{
            rotate: tiltRotate,
            rotateY: tiltY,
            transformStyle: "preserve-3d",
          }}
          animate={boxAnimate}
          transition={boxTransition}
          whileTap={isOpening ? undefined : { scale: 0.93 }}
          className="relative w-[308px] sm:w-[322px] aspect-square flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F6D98E]/80 rounded-3xl"
        >
          {/* Radiant golden light leaking on tap 2 & bursting on tap 3 */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 rounded-full blur-2xl"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{
              opacity: isOpening
                ? 1
                : tapCount >= 2
                ? 0.85
                : tapCount === 1
                ? 0.32
                : 0.16,
              scale: isOpening ? 1.6 : tapCount >= 2 ? 1.15 : 0.85,
            }}
            transition={{ duration: 0.4 }}
            style={{
              background:
                "radial-gradient(circle, rgba(255,250,224,0.98) 0%, rgba(246,217,142,0.78) 46%, rgba(213,179,107,0) 78%)",
            }}
          />

          {/* 3D Matte-Vinyl Sculpted Mystery Box Asset */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={GRADUATION_CONFIG.assets.mysteryBox}
            alt="Mystery Graduation Gift Box"
            draggable={false}
            className="relative z-10 w-full h-full object-contain drop-shadow-[0_18px_24px_rgba(48,58,72,0.26)]"
          />

          {/* Mini Chibi Preview centered neatly inside the box's front left arch window */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-20 left-[32%] top-[71.5%] -translate-x-1/2 -translate-y-1/2 w-[21%] h-[24%] flex items-end justify-center overflow-hidden rounded-t-full rotate-[4deg]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={GRADUATION_CONFIG.assets.graduateCharacter}
              alt=""
              draggable={false}
              className="w-full h-full object-contain object-bottom drop-shadow-sm"
            />
          </div>

          {/* "★ Mystery Box ★" Ribbon Banner across bottom of arch window */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-30 left-[32.5%] top-[84%] -translate-x-1/2 rotate-[5deg] px-2.5 py-0.5 rounded-full bg-gradient-to-b from-[#FFF3C4] to-[#EBC773] border border-[#FFFDF7] shadow-sm whitespace-nowrap"
          >
            <span className="font-display text-[8.5px] font-bold text-[#4A3628] tracking-wide">
              ★ Mystery Box ★
            </span>
          </div>

          {/* Hanging Cream Gift Tag on Right Side (matching mockup!) */}
          <motion.div
            aria-hidden="true"
            animate={
              tapCount > 0 || isOpening
                ? { rotate: [0, 12, -10, 6, 0] }
                : reducedMotion
                ? {}
                : { rotate: [-9, -4, -9] }
            }
            transition={{
              duration: tapCount > 0 ? 0.55 : 4,
              repeat: tapCount > 0 || isOpening ? 0 : Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute z-30 right-[2%] top-[42%] w-[64px] px-1.5 py-2 rounded-xl bg-gradient-to-b from-[#FFFDF7] to-[#F5EDDB] border-2 border-[#D5B36B] shadow-md text-center origin-top"
          >
            <span className="block w-1.5 h-1.5 rounded-full bg-[#D5B36B] mx-auto mb-1" />
            <span className="block font-sans text-[7px] font-bold uppercase tracking-wider text-[#8C6A2E]">
              To:
            </span>
            <span className="block font-display text-[9px] leading-[1.12] font-bold text-[#4A3628]">
              Khairol
              <br />
              Izzat
            </span>
            <span className="block my-1 h-[1px] w-8 mx-auto bg-[#D5B36B]/60" />
            <span className="block text-[6.5px] font-bold text-[#7A5E35] tracking-tight">
              ★ Diploma ★
            </span>
          </motion.div>
        </motion.button>

        {/* Miniature Display Pedestal with 3D Clay Blossoms */}
        <div className="relative -mt-6 w-[306px] sm:w-[322px] h-[52px] pointer-events-none flex items-center justify-center">
          <svg viewBox="0 0 320 68" className="w-full h-full overflow-visible" fill="none">
            <defs>
              <linearGradient id="pedestalRim3d" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#D5B36B" />
                <stop offset="35%" stopColor="#FFF2C6" />
                <stop offset="65%" stopColor="#F5EDDB" />
                <stop offset="100%" stopColor="#C9A255" />
              </linearGradient>
            </defs>
            <ellipse cx="160" cy="54" rx="142" ry="14" fill="#303A48" fillOpacity="0.18" />
            <path
              d="M24 30 L24 42 C24 52, 84 60, 160 60 C236 60, 296 52, 296 42 L296 30 Z"
              fill="url(#pedestalRim3d)"
            />
            <ellipse
              cx="160"
              cy="30"
              rx="136"
              ry="16"
              fill="#FFFDF7"
              stroke="#E8D8B5"
              strokeWidth="2"
            />
          </svg>

          {/* 3D Clay Blossoms around Pedestal (bounce on Tap 2!) */}
          <motion.img
            src="/assets/flowers/white-daisy.webp"
            alt=""
            className="absolute left-0 -top-6 w-14 h-14 object-contain drop-shadow-md"
            animate={tapCount >= 2 ? { y: [0, -8, 0], rotate: [0, -10, 0] } : {}}
            transition={{ duration: 0.45 }}
          />
          <motion.img
            src="/assets/flowers/blue-hydrangea.webp"
            alt=""
            className="absolute right-0 -top-6 w-14 h-14 object-contain drop-shadow-md"
            animate={tapCount >= 2 ? { y: [0, -8, 0], rotate: [0, 10, 0] } : {}}
            transition={{ duration: 0.45 }}
          />
        </div>
      </div>
    </div>
  );
}

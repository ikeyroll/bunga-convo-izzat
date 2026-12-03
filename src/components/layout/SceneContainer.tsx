"use client";

import React, { useCallback, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { GRADUATION_CONFIG } from "@/config/graduation";

interface SceneContainerProps {
  children: React.ReactNode;
  topBar?: React.ReactNode;
  reducedMotion?: boolean;
  onBackgroundTap?: (x: number, y: number) => void;
}

export function SceneContainer({
  children,
  topBar,
  reducedMotion = false,
  onBackgroundTap,
}: SceneContainerProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 20 });

  const bgShiftX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const bgShiftY = useTransform(smoothY, [-1, 1], [-6, 6]);
  const fgFlowerX = useTransform(smoothX, [-1, 1], [14, -14]);
  const fgFlowerY = useTransform(smoothY, [-1, 1], [8, -8]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (reducedMotion || !stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointerX.set(Math.max(-1, Math.min(1, nx)));
      pointerY.set(Math.max(-1, Math.min(1, ny)));
    },
    [pointerX, pointerY, reducedMotion]
  );

  return (
    <div
      className="relative w-full h-[100vh] h-[100dvh] overflow-hidden flex items-center justify-center"
      style={{
        background:
          "radial-gradient(circle at 50% 25%, #CADDF5 0%, #A5BBD4 52%, #8EA8C7 100%)",
      }}
    >
      {/* Extended dreamy desktop backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 hidden md:block overflow-hidden"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={GRADUATION_CONFIG.assets.skyBackground}
          alt=""
          className="w-full h-full object-cover opacity-35 blur-2xl scale-110"
        />
      </div>

      {/* Primary Portrait Composition (iPhone 17 full-bleed on mobile, centered portrait on desktop) */}
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerDown={(e) => {
          onBackgroundTap?.(e.clientX, e.clientY);
        }}
        className="safe-stage relative w-full h-full md:h-[min(94dvh,896px)] md:w-[min(92vw,420px)] md:rounded-[40px] md:shadow-[0_28px_70px_rgba(48,58,72,0.28),0_0_0_6px_rgba(255,253,247,0.65)] overflow-hidden flex flex-col justify-between bg-[#A5BBD4]"
      >
        {/* LAYER 1: 3D Storybook Dreamy Sky Diorama Backdrop with gentle parallax */}
        <motion.div
          aria-hidden="true"
          style={reducedMotion ? {} : { x: bgShiftX, y: bgShiftY }}
          className="pointer-events-none absolute -inset-3 overflow-hidden"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={GRADUATION_CONFIG.assets.skyBackground}
            alt=""
            className="w-full h-full object-cover object-center"
          />
          {/* Soft warm sunlit vignette for readability */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(165,187,212,0.18) 0%, rgba(255,253,247,0.08) 45%, rgba(245,237,219,0.22) 100%)",
            }}
          />

          {/* Ambient twinkling sparkles */}
          {[
            { top: "14%", left: "16%", size: 13, delay: "0s" },
            { top: "19%", right: "14%", size: 15, delay: "0.9s" },
            { top: "36%", left: "9%", size: 11, delay: "1.4s" },
            { top: "33%", right: "10%", size: 13, delay: "0.5s" },
            { top: "55%", left: "12%", size: 12, delay: "1.9s" },
            { top: "58%", right: "12%", size: 11, delay: "1.1s" },
          ].map((s, i) => (
            <svg
              key={i}
              width={s.size}
              height={s.size}
              viewBox="0 0 16 16"
              className="absolute animate-twinkle"
              style={{
                top: s.top,
                left: s.left,
                right: s.right,
                animationDelay: s.delay,
              }}
            >
              <path
                d="M8 0 L9.8 6.2 L16 8 L9.8 9.8 L8 16 L6.2 9.8 L0 8 L6.2 6.2 Z"
                fill="#FFFDF7"
              />
            </svg>
          ))}
        </motion.div>

        {/* LAYER 2: Hanging Celebration Bunting Flags at Top Corners */}
        <svg
          aria-hidden="true"
          viewBox="0 0 420 88"
          className="pointer-events-none absolute top-0 left-0 w-full z-10 drop-shadow-[0_3px_6px_rgba(48,58,72,0.12)]"
          fill="none"
        >
          <path d="M-6 40 Q74 28 134 -4" stroke="#FFFDF7" strokeWidth="2.2" opacity="0.9" />
          <polygon points="10,37 38,32 28,64" fill="#F6D98E" />
          <polygon points="48,30 76,22 68,54" fill="#FFFDF7" />
          <polygon points="84,19 112,8 106,38" fill="#F6D98E" />

          <path d="M426 40 Q346 28 286 -4" stroke="#FFFDF7" strokeWidth="2.2" opacity="0.9" />
          <polygon points="410,37 382,32 392,64" fill="#F6D98E" />
          <polygon points="372,30 344,22 352,54" fill="#FFFDF7" />
          <polygon points="336,19 308,8 314,38" fill="#F6D98E" />
        </svg>

        {/* LAYER 3: Persistent Top Bar */}
        {topBar && (
          <div className="relative z-30 w-full px-4 pt-2 flex items-center justify-between shrink-0">
            {topBar}
          </div>
        )}

        {/* LAYER 4: Active Scene Content */}
        <main className="relative z-20 flex-1 w-full min-h-0 flex flex-col">
          {children}
        </main>

        {/* LAYER 5: Subtle 3D Clay Corner Blossoms behind interactive controls */}
        <motion.div
          aria-hidden="true"
          style={reducedMotion ? {} : { x: fgFlowerX, y: fgFlowerY }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 z-10 overflow-hidden"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/flowers/white-daisy.webp"
            alt=""
            className="absolute -left-6 -bottom-7 w-20 h-20 object-contain opacity-80 drop-shadow-md"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/flowers/blue-hydrangea.webp"
            alt=""
            className="absolute -right-6 -bottom-7 w-20 h-20 object-contain opacity-80 drop-shadow-md"
          />
        </motion.div>
      </div>
    </div>
  );
}

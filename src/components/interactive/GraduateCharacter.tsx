"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { GRADUATION_CONFIG } from "@/config/graduation";
import type { SoundEffectName } from "@/lib/soundEngine";

export interface GraduateCharacterProps {
  size?: number;
  holdingBouquet?: boolean;
  interactive?: boolean;
  happyEyes?: boolean;
  reactSignal?: number;
  onPlaySfx?: (name: SoundEffectName, variant?: number) => void;
  onSparkle?: (x: number, y: number) => void;
  reducedMotion?: boolean;
  className?: string;
}

export function GraduateCharacter({
  size = 210,
  holdingBouquet = false,
  interactive = true,
  happyEyes = false,
  reactSignal = 0,
  onPlaySfx,
  onSparkle,
  reducedMotion = false,
  className = "",
}: GraduateCharacterProps) {
  const [isBouncing, setIsBouncing] = useState(false);
  const [capWiggle, setCapWiggle] = useState(false);
  const [diplomaGlow, setDiplomaGlow] = useState(false);

  const dragX = useMotionValue(0);
  const smoothDragX = useSpring(dragX, { stiffness: 220, damping: 20 });
  const rotateY = useTransform(smoothDragX, [-90, 90], [-18, 18]);
  const rotateZ = useTransform(smoothDragX, [-90, 90], [-5, 5]);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const triggerBounce = () => {
    setIsBouncing(true);
    if (bounceTimerRef.current) clearTimeout(bounceTimerRef.current);
    bounceTimerRef.current = setTimeout(() => setIsBouncing(false), 480);
  };

  useEffect(() => {
    if (reactSignal > 0) {
      const raf = requestAnimationFrame(() => triggerBounce());
      return () => cancelAnimationFrame(raf);
    }
  }, [reactSignal]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (bounceTimerRef.current) clearTimeout(bounceTimerRef.current);
    };
  }, []);

  const handleBodyTap = (e: React.MouseEvent) => {
    if (!interactive) return;
    e.stopPropagation();
    triggerBounce();
    onPlaySfx?.("squeak");
    onSparkle?.(e.clientX, e.clientY);
  };

  const handleCapTap = (e: React.MouseEvent) => {
    if (!interactive) return;
    e.stopPropagation();
    setCapWiggle(true);
    onPlaySfx?.("pop", 1);
    onSparkle?.(e.clientX, e.clientY);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCapWiggle(false), 620);
  };

  const handleDiplomaTap = (e: React.MouseEvent) => {
    if (!interactive) return;
    e.stopPropagation();
    setDiplomaGlow(true);
    onPlaySfx?.("sparkle");
    onSparkle?.(e.clientX, e.clientY);
    setTimeout(() => setDiplomaGlow(false), 700);
  };

  const imgSrc = holdingBouquet
    ? GRADUATION_CONFIG.assets.graduateWithBouquet
    : GRADUATION_CONFIG.assets.graduateCharacter;

  return (
    <div
      className={`relative inline-flex items-center justify-center ${
        interactive ? "cursor-grab active:cursor-grabbing" : ""
      } ${className}`}
      style={{
        width: size,
        height: size * 1.15,
        perspective: 750,
      }}
      onPointerMove={(e) => {
        if (!interactive || e.buttons === 0) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const offset = e.clientX - (rect.left + rect.width / 2);
        dragX.set(Math.max(-90, Math.min(90, offset)));
      }}
      onPointerUp={() => dragX.set(0)}
      onPointerLeave={() => dragX.set(0)}
    >
      <motion.div
        className="relative w-full h-full flex items-center justify-center"
        style={{
          rotateY: interactive ? rotateY : 0,
          rotateZ: interactive ? rotateZ : 0,
          transformStyle: "preserve-3d",
        }}
        animate={
          capWiggle
            ? { rotate: [0, -7, 7, -4, 0], y: [0, -10, 0] }
            : isBouncing
            ? { scaleY: [0.9, 1.07, 1], scaleX: [1.08, 0.95, 1], y: [4, -10, 0] }
            : reducedMotion
            ? { y: 0 }
            : { y: [0, -5, 0], scaleY: [1, 1.015, 1] }
        }
        transition={
          capWiggle || isBouncing
            ? { duration: 0.45, ease: "easeOut" }
            : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
        }
        onClick={handleBodyTap}
        role={interactive ? "button" : undefined}
        tabIndex={interactive ? 0 : undefined}
        aria-label={interactive ? "Graduate collectible figure" : undefined}
        onKeyDown={(e) => {
          if (interactive && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            triggerBounce();
            onPlaySfx?.("squeak");
          }
        }}
      >
        {/* Soft vinyl contact shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 w-[56%] h-4 rounded-full bg-[#303A48]/20 blur-md"
        />

        {/* 3D Matte-Vinyl Collectible Character Render */}
        <AnimatePresence mode="wait">
          <motion.img
            key={imgSrc}
            src={imgSrc}
            alt={
              happyEyes || holdingBouquet
                ? "Smiling graduate collectible holding flower bouquet"
                : "Cute graduate collectible holding diploma"
            }
            draggable={false}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.35 }}
            className="relative z-10 w-full h-full object-contain drop-shadow-[0_14px_20px_rgba(48,58,72,0.22)]"
          />
        </AnimatePresence>

        {/* Interactive Graduation Cap Hit Zone (top 26%) */}
        {interactive && (
          <button
            type="button"
            aria-label="Wiggle graduation cap"
            onClick={handleCapTap}
            className="absolute top-0 left-[15%] w-[70%] h-[26%] z-20 bg-transparent cursor-pointer focus:outline-none"
          />
        )}

        {/* Interactive Diploma / Bouquet Sparkle Hit Zone (lower-left/center) */}
        {interactive && (
          <button
            type="button"
            aria-label={holdingBouquet ? "Sparkle bouquet" : "Sparkle diploma"}
            onClick={handleDiplomaTap}
            className="absolute bottom-[16%] left-[12%] w-[42%] h-[30%] z-20 bg-transparent cursor-pointer focus:outline-none"
          />
        )}

        {/* Golden Sparkle Shimmer when diploma/bouquet is tapped */}
        <AnimatePresence>
          {diplomaGlow && (
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 80 80"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1.25 }}
              exit={{ opacity: 0, scale: 1.5 }}
              transition={{ duration: 0.55 }}
              className="pointer-events-none absolute bottom-[22%] left-[12%] w-16 h-16 z-30"
            >
              <path
                d="M28 12 L32 24 L44 28 L32 32 L28 44 L24 32 L12 28 L24 24 Z"
                fill="#F6D98E"
              />
              <path
                d="M58 34 L60 40 L66 42 L60 44 L58 50 L56 44 L50 42 L56 40 Z"
                fill="#FFFDF7"
              />
            </motion.svg>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

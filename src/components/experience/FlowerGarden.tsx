"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { ArrowRight } from "lucide-react";
import { GRADUATION_CONFIG, type FlowerType } from "@/config/graduation";
import { GraduateCharacter } from "@/components/interactive/GraduateCharacter";
import { InteractiveFlower } from "@/components/interactive/InteractiveFlower";
import { Butterfly } from "@/components/interactive/Butterfly";
import type { SoundEffectName } from "@/lib/soundEngine";

interface FlowerGardenProps {
  collectedFlowers: FlowerType[];
  bouquetCompleted: boolean;
  onCollectFlower: (id: FlowerType) => void;
  onContinue: () => void;
  onPlaySfx: (name: SoundEffectName, variant?: number) => void;
  onSparkle: (x: number, y: number) => void;
  reducedMotion?: boolean;
}

const FLOWER_ASSET_MAP: Record<FlowerType, string> = {
  sunflower: "/assets/flowers/sunflower.webp",
  "white-daisy": "/assets/flowers/white-daisy.webp",
  "blue-hydrangea": "/assets/flowers/blue-hydrangea.webp",
  "white-tulip": "/assets/flowers/white-tulip.webp",
  "cream-blossom": "/assets/flowers/cream-blossom.webp",
};

/**
 * Exact flower positions inside the 210x230 real-3D bouquet coordinate space
 * matching the lush, overflowing cluster in graduate-bouquet.webp.
 */
const BOUQUET_SLOT_LAYOUT: Record<
  FlowerType,
  { left: string; top: string; rotate: number; size: number; z: number }
> = {
  "white-tulip": { left: "24%", top: "28%", rotate: -34, size: 50, z: 10 },
  "cream-blossom": { left: "42%", top: "24%", rotate: -8, size: 48, z: 12 },
  sunflower: { left: "61%", top: "23%", rotate: 12, size: 48, z: 13 },
  "white-daisy": { left: "34%", top: "43%", rotate: -10, size: 46, z: 16 },
  "blue-hydrangea": { left: "56%", top: "42%", rotate: 6, size: 52, z: 17 },
};

interface FlyingFlower {
  id: FlowerType;
  startX: number;
  startY: number;
  midX: number;
  midY: number;
  spin: number;
  label: string;
}

/**
 * Real 3D matte-clay bouquet wrapper & chunky pastel-blue bow extracted directly
 * from graduate-bouquet.webp so the empty -> filling -> complete bouquet is 100% identical in 3D style.
 */
function HeldBouquetWrapper({
  placedFlowers,
  justLandedKey,
  isFinale,
}: {
  placedFlowers: FlowerType[];
  justLandedKey: number;
  isFinale: boolean;
}) {
  return (
    <motion.div
      aria-hidden="true"
      key={`wrap-pulse-${justLandedKey}`}
      initial={false}
      animate={
        isFinale
          ? { scale: [1, 1.12, 1.04], rotate: [0, 4, 0] }
          : justLandedKey > 0
          ? { scale: [1, 1.1, 0.96, 1], rotate: [0, -5, 3, 0] }
          : { scale: 1, rotate: 0 }
      }
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none relative w-[154px] h-[168px] origin-[68%_72%]"
    >
      {/* Radiant golden catch flash ring when a flower lands */}
      <AnimatePresence>
        {justLandedKey > 0 && (
          <motion.div
            key={`ring-${justLandedKey}`}
            initial={{ scale: 0.4, opacity: 0.95 }}
            animate={{ scale: 1.45, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.52, ease: "easeOut" }}
            className="absolute left-[18%] top-[12%] w-[64%] h-[56%] rounded-full border-[3px] border-[#FFF3C4] shadow-[0_0_20px_rgba(246,217,142,0.9)] z-30"
          />
        )}
      </AnimatePresence>

      {/* Soft golden aura behind bouquet opening that brightens as flowers are added */}
      <div
        className="absolute left-[12%] top-[10%] w-[72%] h-[62%] rounded-full blur-xl transition-opacity duration-300"
        style={{
          opacity: isFinale ? 0.95 : 0.18 + placedFlowers.length * 0.14,
          background:
            "radial-gradient(circle, rgba(255,248,214,0.95) 0%, rgba(246,217,142,0.5) 50%, transparent 78%)",
        }}
      />

      {/* BACK LAYER: Matching 3D matte-cream back paper flap aligned to graduate-bouquet.webp */}
      <svg
        viewBox="0 0 210 230"
        className="absolute inset-0 w-full h-full z-0 drop-shadow-[0_6px_10px_rgba(28,34,44,0.22)]"
        fill="none"
      >
        <defs>
          <linearGradient id="realBackCream" x1="18%" y1="12%" x2="80%" y2="75%">
            <stop offset="0%" stopColor="#F4E8CE" />
            <stop offset="52%" stopColor="#E9DAB9" />
            <stop offset="100%" stopColor="#D4C09B" />
          </linearGradient>
          <linearGradient id="realInnerCone" x1="30%" y1="15%" x2="75%" y2="85%">
            <stop offset="0%" stopColor="#DFCEAB" />
            <stop offset="100%" stopColor="#C4B08B" />
          </linearGradient>
        </defs>
        {/* Top-left square-rounded back cream paper corner matching Image 1 */}
        <path
          d="M32 32 C32 25, 39 24, 52 24 L138 30 C152 32, 162 46, 166 68 L145 118 L86 136 L38 112 C32 92, 31 54, 32 32 Z"
          fill="url(#realBackCream)"
        />
        {/* Soft shaded interior fold inside the empty bouquet cone */}
        <path
          d="M44 46 C62 36, 128 38, 152 68 L140 118 L88 134 L46 108 Z"
          fill="url(#realInnerCone)"
          opacity="0.55"
        />
      </svg>

      {/* MIDDLE LAYER: Real 3D clay flowers popping proudly over the bouquet rim */}
      <div className="absolute inset-0 z-10">
        {placedFlowers.map((flowerId) => {
          const slot = BOUQUET_SLOT_LAYOUT[flowerId];
          return (
            <motion.img
              key={`held-${flowerId}`}
              src={FLOWER_ASSET_MAP[flowerId]}
              alt=""
              initial={{ scale: 0.25, opacity: 0, y: -18 }}
              animate={{
                scale: 1,
                opacity: 1,
                y: 0,
                rotate: slot.rotate,
              }}
              transition={{
                type: "spring",
                stiffness: 440,
                damping: 17,
              }}
              style={{
                left: slot.left,
                top: slot.top,
                width: slot.size,
                height: slot.size,
                zIndex: slot.z,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 object-contain drop-shadow-[0_4px_6px_rgba(28,34,44,0.3)]"
            />
          );
        })}

        {/* Gentle pulsing golden sparkle inside the empty wrap before the first tap */}
        {placedFlowers.length === 0 && (
          <motion.svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            animate={{ scale: [0.85, 1.2, 0.85], opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-[46%] top-[34%] -translate-x-1/2 -translate-y-1/2"
          >
            <path
              d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z"
              fill="#FFF6D6"
            />
          </motion.svg>
        )}
      </div>

      {/* FRONT LAYER: REAL 3D matte-clay cream folded wrap + pinched waist + real 3D blue bow! */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/flowers/bouquet-front-3d.png"
        alt=""
        draggable={false}
        className="absolute inset-0 w-full h-full object-contain z-20 pointer-events-none drop-shadow-[0_5px_9px_rgba(24,30,40,0.28)]"
      />
    </motion.div>
  );
}

export function FlowerGarden({
  collectedFlowers,
  bouquetCompleted,
  onCollectFlower,
  onContinue,
  onPlaySfx,
  onSparkle,
  reducedMotion = false,
}: FlowerGardenProps) {
  const [reactSignal, setReactSignal] = useState(0);
  const [flyingFlowers, setFlyingFlowers] = useState<FlyingFlower[]>([]);
  const [placedFlowers, setPlacedFlowers] = useState<FlowerType[]>([]);
  const [justLandedKey, setJustLandedKey] = useState(0);
  const [lastAddedLabel, setLastAddedLabel] = useState<string | null>(null);

  const total = GRADUATION_CONFIG.flowers.length;
  const count = collectedFlowers.length;
  const isWrappingFinale = count >= total && !bouquetCompleted;

  useEffect(() => {
    if (collectedFlowers.length === 0) {
      setPlacedFlowers([]);
      setFlyingFlowers([]);
      setJustLandedKey(0);
      setLastAddedLabel(null);
    }
  }, [collectedFlowers.length]);

  useEffect(() => {
    if (bouquetCompleted) {
      onPlaySfx("celebration");
      if (!reducedMotion) {
        confetti({
          particleCount: 65,
          spread: 78,
          origin: { y: 0.54 },
          colors: ["#F6D98E", "#FFFDF7", "#CADDF5", "#91AA8A", "#D5B36B"],
          disableForReducedMotion: true,
        });
      }
    }
  }, [bouquetCompleted, onPlaySfx, reducedMotion]);

  const handleFlowerTap = (
    id: FlowerType,
    e: React.MouseEvent | React.KeyboardEvent
  ) => {
    e.stopPropagation();
    if (collectedFlowers.includes(id)) return;

    const cfg = GRADUATION_CONFIG.flowers.find((f) => f.id === id);
    onCollectFlower(id);
    onPlaySfx("flowerChime", count);

    if ("clientX" in e) {
      onSparkle(e.clientX, e.clientY);
    }

    if (cfg) {
      setLastAddedLabel(`+ ${cfg.label}`);
      setTimeout(() => {
        setLastAddedLabel((curr) => (curr === `+ ${cfg.label}` ? null : curr));
      }, 1150);

      if (reducedMotion) {
        setPlacedFlowers((prev) => (prev.includes(id) ? prev : [...prev, id]));
        setJustLandedKey((k) => k + 1);
        setReactSignal((s) => s + 1);
      } else {
        // Compute a smooth curved parabolic midpoint arching up toward his bouquet at (~41%, 57%)
        const targetX = 41;
        const targetY = 57;
        const midX = (cfg.x + targetX) / 2 + (cfg.x < 50 ? -6 : 6);
        const midY = Math.min(cfg.y, targetY) - 14;
        const spin = cfg.x < 50 ? 28 : -28;

        setFlyingFlowers((prev) => [
          ...prev,
          {
            id,
            startX: cfg.x,
            startY: cfg.y,
            midX,
            midY,
            spin,
            label: cfg.label,
          },
        ]);

        // Flower lands inside the bouquet wrapper in his arms
        setTimeout(() => {
          setFlyingFlowers((prev) => prev.filter((f) => f.id !== id));
          setPlacedFlowers((prev) => (prev.includes(id) ? prev : [...prev, id]));
          setJustLandedKey((k) => k + 1);
          setReactSignal((s) => s + 1);
          onPlaySfx("pop", Math.min(count, 2));
        }, 520);
      }
    }
  };

  const helperText = isWrappingFinale
    ? "Finishing his bouquet..."
    : count === 0
    ? "Tap each flower to fill his bouquet"
    : count === total - 1
    ? "One last flower to complete his bouquet!"
    : `${total - count} more flowers to fill his bouquet`;

  return (
    <div className="relative flex-1 w-full flex flex-col items-center justify-between px-4 pb-5 pt-1 min-h-0">
      {/* Header: Instruction & Progress Counter */}
      <header className="flex flex-col items-center text-center z-20 shrink-0">
        <h2 className="font-display title-3d-cream font-bold text-[clamp(1.65rem,7vw,2.1rem)] leading-tight">
          {bouquetCompleted ? "Bouquet Complete!" : "Collect the flowers"}
        </h2>

        <div
          className="mt-2 inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FFFDF7]/92 border border-[#E8D8B5] shadow-[0_6px_14px_rgba(48,58,72,0.12)]"
          role="status"
          aria-live="polite"
        >
          <span className="font-display text-sm font-bold text-[#303A48]">
            {count} / {total}
          </span>
          <div className="flex items-center gap-1">
            {GRADUATION_CONFIG.flowers.map((f) => {
              const done = collectedFlowers.includes(f.id);
              return (
                <motion.span
                  key={f.id}
                  animate={done ? { scale: [1, 1.4, 1] } : { scale: 1 }}
                  className="w-3 h-3 rounded-full border border-[#D5B36B]/70"
                  style={{
                    backgroundColor: done
                      ? f.petalColor
                      : "rgba(165,187,212,0.22)",
                  }}
                />
              );
            })}
          </div>
        </div>
      </header>

      {/* Interactive Miniature Flower Garden Playfield */}
      <div className="relative flex-1 w-full min-h-0 my-1 flex items-center justify-center">
        <Butterfly
          size={30}
          flip
          className="absolute top-[4%] left-[8%] z-10"
          delay={0.4}
          reducedMotion={reducedMotion}
        />

        {/* Five BIG, Uniform-Size Collectible Flowers framing the big centered character */}
        {GRADUATION_CONFIG.flowers.map((flower) => {
          const isCollected = collectedFlowers.includes(flower.id);
          return (
            <div
              key={flower.id}
              className="absolute z-30 -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${flower.x}%`,
                top: `${flower.y}%`,
              }}
            >
              <InteractiveFlower
                type={flower.id}
                label={flower.label}
                collected={isCollected}
                size={90}
                swayDuration={flower.swayDuration}
                swayDelay={flower.swayDelay}
                reducedMotion={reducedMotion}
                onCollect={(e) => handleFlowerTap(flower.id, e)}
              />
            </div>
          );
        })}

        {/* CURVED PARABOLIC FLYING FLOWER ARC straight into the bouquet in his arms */}
        <AnimatePresence>
          {flyingFlowers.map((ff) => (
            <motion.div
              key={`fly-${ff.id}`}
              aria-hidden="true"
              initial={{
                left: `${ff.startX}%`,
                top: `${ff.startY}%`,
                scale: 1.05,
                rotate: 0,
                opacity: 1,
              }}
              animate={{
                left: [`${ff.startX}%`, `${ff.midX}%`, "41%"],
                top: [`${ff.startY}%`, `${ff.midY}%`, "57%"],
                scale: [1.05, 1.32, 0.52],
                rotate: [0, ff.spin, -32],
                opacity: [1, 1, 0.95],
              }}
              exit={{ opacity: 0, scale: 0.35 }}
              transition={{
                duration: 0.52,
                times: [0, 0.48, 1],
                ease: [0.22, 1, 0.36, 1],
              }}
              className="pointer-events-none absolute z-50 -translate-x-1/2 -translate-y-1/2"
            >
              {/* Golden sparkle comet halo */}
              <span className="absolute -inset-3 rounded-full bg-[#FFF3C4]/85 blur-md" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={FLOWER_ASSET_MAP[ff.id]}
                alt=""
                className="relative w-20 h-20 object-contain drop-shadow-[0_12px_18px_rgba(213,179,107,0.65)]"
              />
            </motion.div>
          ))}
        </AnimatePresence>

        {/* CENTER HERO: Big Centered Graduate Holding the Empty -> Filling -> Completed Bouquet */}
        <div className="relative z-20 flex flex-col items-center justify-center">
          {/* Celebratory warm golden halo behind character when bouquet is complete or wrapping */}
          {(bouquetCompleted || isWrappingFinale) && (
            <motion.div
              aria-hidden="true"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="pointer-events-none absolute w-80 h-80 rounded-full blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,250,224,0.96) 0%, rgba(246,217,142,0.52) 48%, transparent 78%)",
              }}
            />
          )}

          {/* Floating "+ Flower" micro-toast right above his bouquet */}
          <AnimatePresence>
            {lastAddedLabel && !bouquetCompleted && (
              <motion.span
                key={lastAddedLabel}
                initial={{ opacity: 0, y: 10, scale: 0.85 }}
                animate={{ opacity: 1, y: -6, scale: 1 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.35 }}
                className="pointer-events-none absolute -top-2 z-40 px-3 py-0.5 rounded-full bg-[#FFFDF7]/95 border border-[#E5C982] text-xs font-display font-bold text-[#4A3628] shadow-sm whitespace-nowrap"
              >
                {lastAddedLabel}
              </motion.span>
            )}
          </AnimatePresence>

          {/* Character + Held Bouquet Wrapper Overlay */}
          <div className="relative inline-flex items-center justify-center">
            <GraduateCharacter
              size={bouquetCompleted ? 315 : 292}
              holdingBouquet={bouquetCompleted}
              happyEyes={bouquetCompleted}
              reactSignal={reactSignal}
              interactive
              onPlaySfx={onPlaySfx}
              onSparkle={onSparkle}
              reducedMotion={reducedMotion}
            />

            {/* Empty-to-Full Bouquet Wrapper nestled directly in his arms (matches Image 2's exact bouquet!) */}
            <AnimatePresence>
              {!bouquetCompleted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.12 }}
                  transition={{ duration: 0.32 }}
                  className="pointer-events-none absolute z-30 left-[4%] top-[41%]"
                >
                  <HeldBouquetWrapper
                    placedFlowers={placedFlowers}
                    justLandedKey={justLandedKey}
                    isFinale={isWrappingFinale}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Soft miniature garden grass mound */}
          <svg
            viewBox="0 0 260 34"
            className="-mt-6 w-[270px] h-[32px] pointer-events-none"
            fill="none"
          >
            <ellipse
              cx="130"
              cy="18"
              rx="116"
              ry="13"
              fill="#91AA8A"
              fillOpacity="0.34"
            />
            <ellipse
              cx="130"
              cy="17"
              rx="86"
              ry="9"
              fill="#FFFDF7"
              fillOpacity="0.55"
            />
          </svg>
        </div>
      </div>

      {/* Bottom Action Area */}
      <div className="relative z-30 min-h-[52px] flex items-center justify-center shrink-0 pb-1">
        {bouquetCompleted ? (
          <motion.button
            type="button"
            initial={{ scale: 0.85, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation();
              onPlaySfx("pop", 1);
              onContinue();
            }}
            className="min-h-[48px] px-7 py-3 rounded-full bg-gradient-to-b from-[#FFF3C4] via-[#F6D98E] to-[#E5BE66] border-2 border-[#FFFDF7] text-[#303A48] font-display font-semibold text-base shadow-[0_10px_22px_rgba(48,58,72,0.16)] inline-flex items-center gap-2 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFFDF7]"
          >
            <span>Continue</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
          </motion.button>
        ) : (
          <p className="cloud-pill px-4 py-2 rounded-full text-xs font-semibold text-[#303A48]/80 border border-[#FFFDF7]">
            {helperText}
          </p>
        )}
      </div>
    </div>
  );
}

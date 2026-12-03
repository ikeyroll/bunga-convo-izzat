"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { ArrowRight } from "lucide-react";
import { GRADUATION_CONFIG, type FlowerType } from "@/config/graduation";
import { GraduateCharacter } from "@/components/interactive/GraduateCharacter";
import { InteractiveFlower } from "@/components/interactive/InteractiveFlower";
import { BouquetFlowerArt } from "@/components/interactive/BouquetFlowerArt";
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
 * Big, centered, razor-sharp 3D matte-clay graduation bouquet builder matching
 * the exact paper wrap, pinched waist, blue ribbon bow, 4 sage leaves, and 5 flowers
 * in graduate-bouquet.webp.
 */
function CenteredBouquetBuilder({
  placedFlowers,
  justLandedKey,
  isFinale,
  isPulsing,
}: {
  placedFlowers: FlowerType[];
  justLandedKey: number;
  isFinale: boolean;
  isPulsing: boolean;
}) {
  const has = (id: FlowerType) => placedFlowers.includes(id);
  const count = placedFlowers.length;

  return (
    <motion.div
      aria-hidden="true"
      initial={false}
      animate={
        isFinale
          ? { scale: [1, 1.12, 1.05], y: [0, -10, -4] }
          : isPulsing
            ? { scale: [1, 1.08, 0.96, 1], rotate: [0, -3, 2, 0] }
            : { scale: 1, rotate: 0, y: 0 }
      }
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-[224px] h-[244px] flex items-center justify-center select-none pointer-events-none"
    >
      {/* Radiant golden catch ring when a flower lands */}
      <AnimatePresence>
        {justLandedKey > 0 && (
          <motion.div
            key={`catch-ring-${justLandedKey}`}
            initial={{ scale: 0.45, opacity: 0.95 }}
            animate={{ scale: 1.45, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="absolute left-[14%] top-[8%] w-[70%] h-[58%] rounded-full border-[3px] border-[#FFF3C4] shadow-[0_0_24px_rgba(246,217,142,0.9)] z-30"
          />
        )}
      </AnimatePresence>

      {/* Soft warm halo behind bouquet that intensifies as it fills up */}
      <div
        className="absolute inset-0 rounded-full blur-2xl transition-opacity duration-400"
        style={{
          opacity: isFinale ? 0.98 : 0.35 + count * 0.12,
          background:
            "radial-gradient(circle, rgba(255,250,226,0.96) 0%, rgba(246,217,142,0.45) 52%, transparent 78%)",
        }}
      />

      {/* LAYER 1 (z-0): Back Cream Matte-Clay Paper Wrap (exact silhouette of graduate-bouquet.webp) */}
      <svg
        viewBox="0 0 210 230"
        className="absolute inset-0 w-full h-full z-0 drop-shadow-[0_14px_20px_rgba(48,58,72,0.2)]"
        fill="none"
      >
        <defs>
          <radialGradient id="bqBackPaper" cx="35%" cy="24%" r="76%">
            <stop offset="0%" stopColor="#FAF2DF" />
            <stop offset="58%" stopColor="#EFE1C2" />
            <stop offset="100%" stopColor="#D8C49E" />
          </radialGradient>
        </defs>
        {/* Top-left rounded-square cream paper back corner & cone base */}
        <path
          d="M32 36 C32 27, 40 24, 52 25 L136 31 C150 33, 161 45, 168 68 L152 132 L114 148 L44 120 C34 102, 31 60, 32 36 Z"
          fill="url(#bqBackPaper)"
        />
      </svg>

      {/* LAYER 2 (z-10): Exact 5 Flowers + Exact 4 Sculpted Sage-Green Leaves tightly nestled like graduate-bouquet.webp */}
      <div className="absolute inset-0 z-10">
        {/* LEAF 1: Top-center pointed leaf tucked cleanly behind Pink & Yellow Roses */}
        <AnimatePresence>
          {(has("pink-rose") || has("lavender")) && (
            <motion.svg
              key="leaf-top"
              viewBox="0 0 210 230"
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 380, damping: 18 }}
              className="absolute inset-0 w-full h-full z-[9]"
              fill="none"
            >
              <defs>
                <radialGradient id="bqLeafTop" cx="35%" cy="30%" r="72%">
                  <stop offset="0%" stopColor="#B4CFA9" />
                  <stop offset="65%" stopColor="#86A77D" />
                  <stop offset="100%" stopColor="#64865C" />
                </radialGradient>
              </defs>
              <path
                d="M100 50 C88 28, 92 10, 106 7 C120 14, 124 32, 112 52 Z"
                fill="url(#bqLeafTop)"
              />
              <path d="M105 14 Q106 30 107 46" stroke="#618259" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
            </motion.svg>
          )}
        </AnimatePresence>

        {/* FLOWER 1: Lavender (two lush purple sprigs fanning tightly behind Pink Rose) */}
        <AnimatePresence>
          {has("lavender") && (
            <motion.div
              key="placed-lavender"
              initial={{ scale: 0.25, opacity: 0, x: -18, y: -18 }}
              animate={{ scale: 1, opacity: 1, x: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 420, damping: 17 }}
              className="absolute inset-0 z-[10]"
            >
              {/* Upper-center lavender sprig */}
              <div className="absolute left-[21%] top-[-3%] -rotate-[20deg]">
                <BouquetFlowerArt type="lavender" size={76} />
              </div>
              {/* Left outer lavender sprig */}
              <div className="absolute left-[-1%] top-[13%] -rotate-[48deg]">
                <BouquetFlowerArt type="lavender" size={86} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* LEAF 2: Left outer pointed leaf tucked cleanly behind White Daisy */}
        <AnimatePresence>
          {has("white-daisy") && (
            <motion.svg
              key="leaf-left"
              viewBox="0 0 210 230"
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 380, damping: 18 }}
              className="absolute inset-0 w-full h-full z-[11]"
              fill="none"
            >
              <defs>
                <radialGradient id="bqLeafLeft" cx="35%" cy="30%" r="72%">
                  <stop offset="0%" stopColor="#B4CFA9" />
                  <stop offset="65%" stopColor="#86A77D" />
                  <stop offset="100%" stopColor="#64865C" />
                </radialGradient>
              </defs>
              <path
                d="M64 96 C44 80, 19 80, 13 94 C20 110, 44 114, 66 104 Z"
                fill="url(#bqLeafLeft)"
              />
              <path d="M20 94 Q40 97 58 100" stroke="#618259" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
            </motion.svg>
          )}
        </AnimatePresence>

        {/* FLOWER 2: Pink Rose (plump spiral pink rose touching Lavender, Yellow Rose, Daisy & Hydrangea) */}
        <AnimatePresence>
          {has("pink-rose") && (
            <motion.div
              key="placed-pink-rose"
              initial={{ scale: 0.25, opacity: 0, y: -18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 420, damping: 17 }}
              className="absolute left-[22%] top-[10%] z-[13] drop-shadow-[0_4px_6px_rgba(48,58,72,0.2)]"
            >
              <BouquetFlowerArt type="pink-rose" size={86} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* FLOWER 3: Yellow Rose + Right Leaf (nested tightly against Pink Rose & Hydrangea) */}
        <AnimatePresence>
          {has("yellow-rose") && (
            <motion.div
              key="placed-yellow-rose"
              initial={{ scale: 0.25, opacity: 0, y: -18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 420, damping: 17 }}
              className="absolute inset-0 z-[12]"
            >
              <div className="absolute left-[47%] top-[9%] rotate-[8deg] drop-shadow-[0_4px_6px_rgba(48,58,72,0.2)]">
                <BouquetFlowerArt type="yellow-rose" size={82} />
              </div>
              {/* LEAF 3: Right pointed leaf tucking snugly beside Yellow Rose & Hydrangea */}
              <svg viewBox="0 0 210 230" className="absolute inset-0 w-full h-full z-[14]" fill="none">
                <defs>
                  <radialGradient id="bqLeafRight" cx="35%" cy="30%" r="72%">
                    <stop offset="0%" stopColor="#B4CFA9" />
                    <stop offset="65%" stopColor="#86A77D" />
                    <stop offset="100%" stopColor="#64865C" />
                  </radialGradient>
                </defs>
                <path
                  d="M132 90 C142 68, 157 55, 172 60 C168 78, 156 92, 138 98 Z"
                  fill="url(#bqLeafRight)"
                />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* FLOWER 4: White Daisy (plump white daisy nestled front-left against Pink Rose & Hydrangea) */}
        <AnimatePresence>
          {has("white-daisy") && (
            <motion.div
              key="placed-white-daisy"
              initial={{ scale: 0.25, opacity: 0, y: -14 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 420, damping: 17 }}
              className="absolute left-[18%] top-[29%] -rotate-[6deg] z-[16] drop-shadow-[0_4px_6px_rgba(48,58,72,0.22)]"
            >
              <BouquetFlowerArt type="white-daisy" size={76} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* FLOWER 5: Blue Hydrangea + Front Rim Leaf (lush cluster filling the entire center-right pocket!) */}
        <AnimatePresence>
          {has("blue-hydrangea") && (
            <motion.div
              key="placed-blue-hydrangea"
              initial={{ scale: 0.25, opacity: 0, y: -14 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 420, damping: 17 }}
              className="absolute inset-0 z-[17]"
            >
              <div className="absolute left-[38%] top-[24%] rotate-[6deg] drop-shadow-[0_4px_6px_rgba(48,58,72,0.22)]">
                <BouquetFlowerArt type="blue-hydrangea" size={94} />
              </div>
              {/* LEAF 4: Bottom-front leaf tucked between Daisy & Hydrangea on cream rim */}
              <svg viewBox="0 0 210 230" className="absolute inset-0 w-full h-full z-[18]" fill="none">
                <defs>
                  <radialGradient id="bqLeafBottom" cx="35%" cy="30%" r="72%">
                    <stop offset="0%" stopColor="#B4CFA9" />
                    <stop offset="65%" stopColor="#86A77D" />
                    <stop offset="100%" stopColor="#64865C" />
                  </radialGradient>
                </defs>
                <path
                  d="M78 122 C87 108, 108 104, 117 116 C108 130, 89 135, 78 127 Z"
                  fill="url(#bqLeafBottom)"
                />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty-state gentle golden sparkle inviting the first tap */}
        {count === 0 && (
          <motion.svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            animate={{ scale: [0.85, 1.2, 0.85], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-[44%] top-[33%] -translate-x-1/2 -translate-y-1/2"
          >
            <path
              d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z"
              fill="#FFFDF7"
            />
          </motion.svg>
        )}
      </div>

      {/* LAYER 3 (z-20): Crisp 3D Matte-Clay Front Folded Cream Wrap + Pinched Waist + Blue Bow */}
      <svg
        viewBox="0 0 210 230"
        className="absolute inset-0 w-full h-full z-20 pointer-events-none drop-shadow-[0_8px_14px_rgba(48,58,72,0.22)]"
        fill="none"
      >
        <defs>
          <radialGradient id="bqFrontLeft" cx="32%" cy="35%" r="74%">
            <stop offset="0%" stopColor="#FFFBF0" />
            <stop offset="58%" stopColor="#F5E9CE" />
            <stop offset="100%" stopColor="#DECAA4" />
          </radialGradient>
          <radialGradient id="bqFrontRight" cx="45%" cy="30%" r="74%">
            <stop offset="0%" stopColor="#FFFDF5" />
            <stop offset="60%" stopColor="#F2E4C6" />
            <stop offset="100%" stopColor="#D7C19A" />
          </radialGradient>
          <radialGradient id="bqTailPaper" cx="45%" cy="40%" r="72%">
            <stop offset="0%" stopColor="#FAF0D8" />
            <stop offset="65%" stopColor="#E9D8B5" />
            <stop offset="100%" stopColor="#D2BC94" />
          </radialGradient>
          <radialGradient id="bqBlueBow" cx="35%" cy="28%" r="75%">
            <stop offset="0%" stopColor="#A6C1EE" />
            <stop offset="55%" stopColor="#7C9BD4" />
            <stop offset="100%" stopColor="#5B7AB6" />
          </radialGradient>
          <linearGradient id="bqBlueTail" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8AA7DF" />
            <stop offset="100%" stopColor="#5D7CB8" />
          </linearGradient>
        </defs>

        {/* Bottom flared cream paper tail seamlessly joined to pinched waist */}
        <path
          d="M144 146 L196 172 C198 188, 188 206, 176 213 C168 214, 160 204, 150 182 L140 156 Z"
          fill="url(#bqTailPaper)"
        />

        {/* Left overlapping curved cream paper fold */}
        <path
          d="M36 108 C56 126, 86 136, 114 128 C132 123, 146 114, 154 106 L154 156 C132 162, 92 154, 62 138 C46 129, 39 118, 36 108 Z"
          fill="url(#bqFrontLeft)"
        />

        {/* Right overlapping curved cream paper fold crossing into pinched waist */}
        <path
          d="M165 66 C176 92, 179 124, 171 142 C164 152, 154 157, 146 157 C140 144, 142 114, 150 92 C155 78, 160 70, 165 66 Z"
          fill="url(#bqFrontRight)"
        />
        {/* Soft vertical paper fold crease highlight */}
        <path
          d="M162 72 C152 96, 145 126, 148 153"
          stroke="#D7C19A"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Chunky 3D Matte-Clay Pastel-Blue Ribbon Bow tied around pinched waist */}
        {/* Left bow loop */}
        <path
          d="M162 156 C146 164, 138 176, 146 184 C154 190, 166 178, 170 164 Z"
          fill="url(#bqBlueBow)"
        />
        {/* Right bow loop */}
        <path
          d="M174 148 C184 134, 198 134, 202 146 C204 156, 190 162, 176 158 Z"
          fill="url(#bqBlueBow)"
        />
        {/* Left ribbon tail */}
        <path
          d="M168 164 L166 200 C170 202, 177 200, 180 197 L176 162 Z"
          fill="url(#bqBlueTail)"
        />
        {/* Right ribbon tail */}
        <path
          d="M176 158 L206 168 C208 164, 207 157, 204 154 L177 150 Z"
          fill="url(#bqBlueTail)"
        />
        {/* Plump central knot */}
        <rect
          x="160"
          y="146"
          width="17"
          height="16"
          rx="7"
          transform="rotate(-34 168 154)"
          fill="url(#bqBlueBow)"
        />
        {/* Soft matte specular highlight on knot */}
        <ellipse cx="167" cy="151" rx="3.8" ry="1.8" transform="rotate(-34 167 151)" fill="#D6E5FB" opacity="0.7" />
      </svg>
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
  const [flyingFlowers, setFlyingFlowers] = useState<FlyingFlower[]>([]);
  const [placedFlowers, setPlacedFlowers] = useState<FlowerType[]>([]);
  const [justLandedKey, setJustLandedKey] = useState(0);
  const [isPulsing, setIsPulsing] = useState(false);
  const [lastAddedLabel, setLastAddedLabel] = useState<string | null>(null);

  const total = GRADUATION_CONFIG.flowers.length;
  const count = collectedFlowers.length;
  const isWrappingFinale = count >= total && !bouquetCompleted;
  const visiblePlacedFlowers = count === 0 ? [] : placedFlowers;

  useEffect(() => {
    if (bouquetCompleted) {
      onPlaySfx("celebration");
      if (!reducedMotion) {
        confetti({
          particleCount: 68,
          spread: 78,
          origin: { y: 0.54 },
          colors: ["#F6D98E", "#FFFDF7", "#CADDF5", "#F6B8C8", "#C3A8E8"],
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
      } else {
        // Curved parabolic arc straight into the centered bouquet opening (50%, 46%)
        const targetX = 48;
        const targetY = 46;
        const midX = (cfg.x + targetX) / 2 + (cfg.x < 50 ? -6 : 6);
        const midY = Math.min(cfg.y, targetY) - 14;
        const spin = cfg.x < 50 ? 24 : -24;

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

        setTimeout(() => {
          setFlyingFlowers((prev) => prev.filter((f) => f.id !== id));
          setPlacedFlowers((prev) => (prev.includes(id) ? prev : [...prev, id]));
          setJustLandedKey((k) => k + 1);
          setIsPulsing(true);
          setTimeout(() => setIsPulsing(false), 450);
          onPlaySfx("pop", Math.min(count, 2));
        }, 500);
      }
    }
  };

  const helperText = isWrappingFinale
    ? "Tying the ribbon..."
    : count === 0
      ? "Tap each flower to build his bouquet"
      : count === total - 1
        ? "One last flower to complete the bouquet!"
        : `${total - count} more flowers to finish the bouquet`;

  return (
    <div className="relative flex-1 w-full flex flex-col items-center justify-between px-4 pb-5 pt-1 min-h-0">
      {/* Header: Instruction & Progress Counter */}
      <header className="flex flex-col items-center text-center z-20 shrink-0">
        <h2 className="font-display title-3d-cream font-bold text-[clamp(1.65rem,7vw,2.1rem)] leading-tight">
          {bouquetCompleted ? "Bouquet Complete!" : "Build the Bouquet"}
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

        {/* Five Crisp Uniform 3D Clay Flowers orbiting around the centered bouquet */}
        {!bouquetCompleted &&
          GRADUATION_CONFIG.flowers.map((flower) => {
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
                  size={88}
                  swayDuration={flower.swayDuration}
                  swayDelay={flower.swayDelay}
                  reducedMotion={reducedMotion}
                  onCollect={(e) => handleFlowerTap(flower.id, e)}
                />
              </div>
            );
          })}

        {/* CURVED PARABOLIC FLYING FLOWER ARC straight into the centered bouquet */}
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
                left: [`${ff.startX}%`, `${ff.midX}%`, "48%"],
                top: [`${ff.startY}%`, `${ff.midY}%`, "46%"],
                scale: [1.05, 1.28, 0.72],
                rotate: [0, ff.spin, -12],
                opacity: [1, 1, 0.95],
              }}
              exit={{ opacity: 0, scale: 0.4 }}
              transition={{
                duration: 0.5,
                times: [0, 0.48, 1],
                ease: [0.22, 1, 0.36, 1],
              }}
              className="pointer-events-none absolute z-50 -translate-x-1/2 -translate-y-1/2"
            >
              <span className="absolute -inset-2 rounded-full bg-[#FFF3C4]/80 blur-md" />
              <BouquetFlowerArt type={ff.id} size={82} withStem />
            </motion.div>
          ))}
        </AnimatePresence>

        {/* CENTER STAGE: Empty -> Filling Bouquet Builder, then reveals Big Smiling Graduate holding it! */}
        <AnimatePresence mode="wait">
          {!bouquetCompleted ? (
            <motion.div
              key="stage-bouquet-builder"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.15, y: -16 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-20 flex flex-col items-center justify-center"
            >
              {/* Floating "+ Flower" micro-badge */}
              <AnimatePresence>
                {lastAddedLabel && (
                  <motion.span
                    key={lastAddedLabel}
                    initial={{ opacity: 0, y: 8, scale: 0.85 }}
                    animate={{ opacity: 1, y: -8, scale: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.35 }}
                    className="pointer-events-none absolute -top-4 z-40 px-3 py-0.5 rounded-full bg-[#FFFDF7]/95 border border-[#E5C982] text-xs font-display font-bold text-[#4A3628] shadow-sm whitespace-nowrap"
                  >
                    {lastAddedLabel}
                  </motion.span>
                )}
              </AnimatePresence>

              <CenteredBouquetBuilder
                placedFlowers={visiblePlacedFlowers}
                justLandedKey={justLandedKey}
                isFinale={isWrappingFinale}
                isPulsing={isPulsing}
              />

              {/* Soft shadow mound under centered bouquet */}
              <svg
                viewBox="0 0 220 30"
                className="-mt-4 w-[190px] h-[24px] pointer-events-none"
                fill="none"
              >
                <ellipse cx="110" cy="15" rx="88" ry="10" fill="#91AA8A" fillOpacity="0.28" />
                <ellipse cx="110" cy="14" rx="60" ry="7" fill="#FFFDF7" fillOpacity="0.52" />
              </svg>
            </motion.div>
          ) : (
            <motion.div
              key="stage-graduate-complete"
              initial={{ opacity: 0, scale: 0.84, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="relative z-20 flex flex-col items-center justify-center"
            >
              {/* Celebratory warm golden halo behind character */}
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

              <GraduateCharacter
                size={315}
                holdingBouquet
                happyEyes
                interactive
                onPlaySfx={onPlaySfx}
                onSparkle={onSparkle}
                reducedMotion={reducedMotion}
              />

              <svg
                viewBox="0 0 260 34"
                className="-mt-6 w-[270px] h-[32px] pointer-events-none"
                fill="none"
              >
                <ellipse cx="130" cy="18" rx="116" ry="13" fill="#91AA8A" fillOpacity="0.34" />
                <ellipse cx="130" cy="17" rx="86" ry="9" fill="#FFFDF7" fillOpacity="0.55" />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>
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

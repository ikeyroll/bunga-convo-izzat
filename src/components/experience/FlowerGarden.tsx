"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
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
  const total = GRADUATION_CONFIG.flowers.length;
  const count = collectedFlowers.length;

  useEffect(() => {
    if (bouquetCompleted) {
      onPlaySfx("celebration");
      if (!reducedMotion) {
        confetti({
          particleCount: 50,
          spread: 68,
          origin: { y: 0.62 },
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
    onCollectFlower(id);
    setReactSignal((s) => s + 1);
    onPlaySfx("flowerChime", count);
    if ("clientX" in e) {
      onSparkle(e.clientX, e.clientY);
    }
  };

  return (
    <div className="relative flex-1 w-full flex flex-col items-center justify-between px-4 pb-5 pt-1 min-h-0">
      {/* Header: Instruction & Progress Counter */}
      <header className="flex flex-col items-center text-center z-20 shrink-0">
        <h2 className="font-display title-3d-cream font-bold text-[clamp(1.65rem,7vw,2.1rem)] leading-tight">
          {bouquetCompleted ? "Bouquet Complete" : "Collect the flowers"}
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
                  animate={done ? { scale: [1, 1.35, 1] } : { scale: 1 }}
                  className="w-3 h-3 rounded-full border border-[#D5B36B]/70"
                  style={{
                    backgroundColor: done ? f.petalColor : "rgba(165,187,212,0.22)",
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
          className="absolute top-[6%] left-[10%] z-10"
          delay={0.4}
          reducedMotion={reducedMotion}
        />

        {/* Five Collectible Flowers positioned cleanly around the character */}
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
                size={70}
                swayDuration={flower.swayDuration}
                swayDelay={flower.swayDelay}
                reducedMotion={reducedMotion}
                onCollect={(e) => handleFlowerTap(flower.id, e)}
              />
            </div>
          );
        })}

        {/* Graduate Collectible Character big and centered in the middle receiving the bouquet */}
        <div className="relative z-20 flex flex-col items-center justify-center">
          {/* Celebratory warm golden halo behind character when bouquet is complete */}
          {bouquetCompleted && (
            <motion.div
              aria-hidden="true"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="pointer-events-none absolute w-80 h-80 rounded-full blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,250,224,0.95) 0%, rgba(246,217,142,0.5) 48%, transparent 78%)",
              }}
            />
          )}

          <GraduateCharacter
            size={bouquetCompleted ? 315 : 275}
            holdingBouquet={bouquetCompleted}
            happyEyes={bouquetCompleted}
            reactSignal={reactSignal}
            interactive
            onPlaySfx={onPlaySfx}
            onSparkle={onSparkle}
            reducedMotion={reducedMotion}
          />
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
            Tap each flower to build his bouquet
          </p>
        )}
      </div>
    </div>
  );
}

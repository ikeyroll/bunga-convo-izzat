"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { GRADUATION_CONFIG, type PhotoMemoryItem } from "@/config/graduation";
import { GraduateCharacter } from "@/components/interactive/GraduateCharacter";
import type { SoundEffectName } from "@/lib/soundEngine";

interface PhotoMemoriesProps {
  onContinue: () => void;
  onPlaySfx: (name: SoundEffectName, variant?: number) => void;
  reducedMotion?: boolean;
}

function DioramaFallbackArt({
  variant,
}: {
  variant?: "study" | "campus" | "diploma";
}) {
  if (variant === "study") {
    return (
      <div className="w-full h-full relative overflow-hidden bg-gradient-to-b from-[#D9E7F8] via-[#EEF4FC] to-[#F5EDDB] flex flex-col items-center justify-end p-3">
        {/* Warm desk lamp glow */}
        <div
          className="absolute right-4 top-4 w-24 h-24 rounded-full blur-xl opacity-75"
          style={{ background: "radial-gradient(circle, #FFF2C6 0%, transparent 72%)" }}
        />
        {/* Books stack */}
        <svg viewBox="0 0 220 220" className="w-full h-full" fill="none">
          <rect x="24" y="156" width="172" height="16" rx="6" fill="#D5B36B" />
          <rect x="34" y="138" width="52" height="18" rx="4" fill="#A5BBD4" stroke="#FFFDF7" strokeWidth="1.5" />
          <rect x="40" y="122" width="44" height="16" rx="4" fill="#91AA8A" stroke="#FFFDF7" strokeWidth="1.5" />
          {/* Little lamp */}
          <path d="M168 156 L168 112 L154 96" stroke="#303A48" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M140 98 L168 98 L160 80 L148 80 Z" fill="#F6D98E" stroke="#D5B36B" strokeWidth="1.5" />
        </svg>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 scale-[0.58] origin-bottom">
          <GraduateCharacter size={180} interactive={false} />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative overflow-hidden bg-gradient-to-b from-[#B9D1EC] via-[#D9E8F9] to-[#F5EDDB] flex flex-col items-center justify-end">
      {/* Pastel miniature campus pavilion silhouette */}
      <svg viewBox="0 0 240 200" className="absolute inset-0 w-full h-full opacity-85" fill="none">
        <circle cx="50" cy="42" r="22" fill="#FFFDF7" opacity="0.7" />
        <circle cx="72" cy="46" r="18" fill="#FFFDF7" opacity="0.7" />
        <circle cx="188" cy="38" r="20" fill="#FFFDF7" opacity="0.7" />
        <rect x="42" y="96" width="156" height="72" rx="6" fill="#F5EDDB" stroke="#DFD0B4" strokeWidth="1.5" />
        <path d="M34 98 L120 62 L206 98 Z" fill="#A5BBD4" stroke="#FFFDF7" strokeWidth="1.5" />
        <rect x="64" y="114" width="18" height="30" rx="9" fill="#CADDF5" />
        <rect x="111" y="114" width="18" height="30" rx="9" fill="#CADDF5" />
        <rect x="158" y="114" width="18" height="30" rx="9" fill="#CADDF5" />
      </svg>
      <div className="relative z-10 -mb-2 scale-[0.72] origin-bottom">
        <GraduateCharacter size={180} interactive={false} happyEyes />
      </div>
    </div>
  );
}

function PolaroidCard({
  item,
  enlarged = false,
}: {
  item: PhotoMemoryItem;
  enlarged?: boolean;
}) {
  return (
    <div
      className={`relative bg-[#FFFDF7] rounded-2xl p-3 pb-5 border border-[#EFE5D1] shadow-[0_18px_36px_rgba(48,58,72,0.2)] ${
        enlarged ? "w-[min(86vw,340px)]" : "w-[248px] sm:w-[266px]"
      }`}
    >
      {/* Cute golden paperclip on top */}
      <svg
        aria-hidden="true"
        width="26"
        height="42"
        viewBox="0 0 26 42"
        fill="none"
        className="absolute -top-5 left-6 z-20 drop-shadow-sm"
      >
        <path
          d="M9 12 L9 30 C9 34, 17 34, 17 30 L17 9 C17 4, 6 4, 6 9 L6 26"
          stroke="#D5B36B"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>

      {/* Corner sticker */}
      <span
        aria-hidden="true"
        className="absolute -top-3 -right-3 z-20 w-9 h-9 rounded-full bg-gradient-to-b from-[#FFF3C4] to-[#F6D98E] border-2 border-[#FFFDF7] shadow flex items-center justify-center text-[#303A48]"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          {item.sticker === "cap" ? (
            <path d="M12 5 L21 9.5 L12 14 L3 9.5 Z M6 12 V16 Q12 19 18 16 V12" stroke="#303A48" strokeWidth="2" strokeLinejoin="round" />
          ) : (
            <path d="M12 3 L14.5 9 L21 9.5 L16 13.8 L17.5 20 L12 16.6 L6.5 20 L8 13.8 L3 9.5 L9.5 9 Z" fill="#D5B36B" stroke="#303A48" strokeWidth="1.4" />
          )}
        </svg>
      </span>

      {/* Square Photo Frame */}
      <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-[#CADDF5]/35 border border-[#E8D8B5]/60">
        {item.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.src}
            alt={item.label}
            draggable={false}
            className="w-full h-full object-cover"
          />
        ) : (
          <DioramaFallbackArt variant={item.illustrationVariant} />
        )}
      </div>

      {/* Minimal handwritten scrapbook label */}
      <p className="mt-3 text-center font-hand text-[22px] font-semibold text-[#303A48] leading-none">
        {item.label}
      </p>
    </div>
  );
}

export function PhotoMemories({
  onContinue,
  onPlaySfx,
  reducedMotion = false,
}: PhotoMemoriesProps) {
  const photos = GRADUATION_CONFIG.photos;
  const [activeIndex, setActiveIndex] = useState(0);
  const [enlargedPhoto, setEnlargedPhoto] = useState<PhotoMemoryItem | null>(
    null
  );

  const goPrev = () => {
    onPlaySfx("swipe");
    setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const goNext = () => {
    onPlaySfx("swipe");
    setActiveIndex((prev) => (prev + 1) % photos.length);
  };

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -55) {
      goNext();
    } else if (info.offset.x > 55) {
      goPrev();
    }
  };

  const currentPhoto = photos[activeIndex];

  return (
    <div className="relative flex-1 w-full flex flex-col items-center justify-between px-4 pb-5 pt-1 min-h-0">
      {/* Header + Skip control */}
      <header className="w-full flex flex-col items-center text-center z-20 shrink-0">
        <div className="w-full flex items-center justify-between px-1">
          <span className="w-14" aria-hidden="true" />
          <h2 className="font-display title-3d-cream font-bold text-[clamp(1.6rem,6.8vw,2rem)] leading-tight">
            Photo Memories
          </h2>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPlaySfx("pop", 0);
              onContinue();
            }}
            className="min-w-[44px] min-h-[44px] px-3 rounded-full bg-[#FFFDF7]/85 border border-[#FFFDF7] text-xs font-bold text-[#303A48] shadow-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B36B]"
          >
            Skip
          </button>
        </div>
        <p className="mt-0.5 text-xs font-semibold text-[#303A48]/70">
          Swipe or tap a photo to zoom
        </p>
      </header>

      {/* Interactive Polaroid Deck */}
      <div className="relative flex-1 w-full flex items-center justify-center min-h-0 my-1">
        {/* Left Arrow Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
          aria-label="Previous memory"
          className="absolute left-0 z-30 w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-[#FFFDF7]/88 border border-[#FFFDF7] shadow-md flex items-center justify-center text-[#303A48] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B36B]"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Stacked Decorative Back Card */}
        <div
          aria-hidden="true"
          className="absolute w-[240px] sm:w-[258px] h-[300px] rounded-2xl bg-[#F5EDDB]/90 border border-[#E8D8B5] shadow-md rotate-[5deg] translate-x-2 translate-y-1 pointer-events-none"
        />

        {/* Active Draggable Polaroid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPhoto.id}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.45}
            onDragEnd={handleDragEnd}
            onClick={(e) => {
              e.stopPropagation();
              onPlaySfx("pop", 0);
              setEnlargedPhoto(currentPhoto);
            }}
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.9, rotate: currentPhoto.rotation * 2 }
            }
            animate={{
              opacity: 1,
              scale: 1,
              rotate: currentPhoto.rotation,
            }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.88, y: -14 }
            }
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="relative z-20 cursor-grab active:cursor-grabbing"
          >
            <PolaroidCard item={currentPhoto} />
          </motion.div>
        </AnimatePresence>

        {/* Right Arrow Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goNext();
          }}
          aria-label="Next memory"
          className="absolute right-0 z-30 w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-[#FFFDF7]/88 border border-[#FFFDF7] shadow-md flex items-center justify-center text-[#303A48] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B36B]"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Pagination Dots + Continue CTA */}
      <div className="relative z-20 flex flex-col items-center gap-3 shrink-0 pb-1">
        <div className="flex items-center gap-2">
          {photos.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPlaySfx("swipe");
                setActiveIndex(idx);
              }}
              aria-label={`View ${p.label}`}
              className="p-1 cursor-pointer"
            >
              <span
                className="block rounded-full transition-all duration-300"
                style={{
                  width: idx === activeIndex ? 20 : 8,
                  height: 8,
                  backgroundColor:
                    idx === activeIndex ? "#D5B36B" : "rgba(48,58,72,0.24)",
                }}
              />
            </button>
          ))}
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.95 }}
          onClick={(e) => {
            e.stopPropagation();
            onPlaySfx("celebration");
            onContinue();
          }}
          className="min-h-[48px] px-7 py-3 rounded-full bg-gradient-to-b from-[#FFF3C4] via-[#F6D98E] to-[#E5BE66] border-2 border-[#FFFDF7] text-[#303A48] font-display font-semibold text-base shadow-[0_10px_22px_rgba(48,58,72,0.16)] inline-flex items-center gap-2 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFFDF7]"
        >
          <span>Open final card</span>
          <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
        </motion.button>
      </div>

      {/* Tap-to-enlarge Polaroid Modal */}
      <AnimatePresence>
        {enlargedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              e.stopPropagation();
              setEnlargedPhoto(null);
            }}
            className="fixed inset-0 z-50 bg-[#303A48]/55 backdrop-blur-sm flex flex-col items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.86, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.88, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="relative"
            >
              <button
                type="button"
                aria-label="Close enlarged photo"
                onClick={() => setEnlargedPhoto(null)}
                className="absolute -top-12 right-0 w-11 h-11 rounded-full bg-[#FFFDF7] text-[#303A48] shadow-lg flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <PolaroidCard item={enlargedPhoto} enlarged />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

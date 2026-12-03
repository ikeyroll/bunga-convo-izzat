"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Download, RotateCcw, Share2, Check } from "lucide-react";
import { GRADUATION_CONFIG } from "@/config/graduation";
import { GraduateCharacter } from "@/components/interactive/GraduateCharacter";
import { FloatingStar } from "@/components/interactive/FloatingStar";
import { exportCardAsImage, shareExperience } from "@/lib/exportCard";
import type { SoundEffectName } from "@/lib/soundEngine";

interface FinalGraduationCardProps {
  onReplay: () => void;
  onPlaySfx: (name: SoundEffectName, variant?: number) => void;
  onSparkle: (x: number, y: number) => void;
  reducedMotion?: boolean;
}

/** Delicate 4-point golden sparkle */
function GoldSparkle({
  size = 14,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M12 1.5 L14.4 9.6 L22.5 12 L14.4 14.4 L12 22.5 L9.6 14.4 L1.5 12 L9.6 9.6 Z"
        fill="#F3CD6D"
      />
      <path
        d="M12 4.5 L13.4 10.6 L19.5 12 L13.4 13.4 L12 19.5 L10.6 13.4 L4.5 12 L10.6 10.6 Z"
        fill="#FFF5CC"
        opacity="0.7"
      />
    </svg>
  );
}

/** Delicate pastel 5-petal blossom SVG matching the reference card corners */
function PastelBlossom({
  variant = "blue",
  size = 38,
  className = "",
}: {
  variant?: "blue" | "white";
  size?: number;
  className?: string;
}) {
  const petalFill = variant === "blue" ? "#9CB4E6" : "#FFFDF9";
  const petalShade = variant === "blue" ? "#7C97D4" : "#E8EEF8";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none drop-shadow-[0_3px_6px_rgba(95,120,175,0.22)] ${className}`}
    >
      {[0, 72, 144, 216, 288].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 32 32)`}>
          <ellipse
            cx="32"
            cy="16"
            rx="9.5"
            ry="13"
            fill={petalFill}
            stroke={petalShade}
            strokeWidth="1"
          />
        </g>
      ))}
      <circle cx="32" cy="32" r="7" fill="#F4CC6B" />
      <circle cx="30" cy="30" r="2.6" fill="#FFF3C6" opacity="0.85" />
    </svg>
  );
}

/** Symmetrical golden laurel sprig flanking the header */
function GoldenLaurel({
  side,
  className = "",
}: {
  side: "left" | "right";
  className?: string;
}) {
  return (
    <svg
      width="32"
      height="46"
      viewBox="0 0 36 52"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${
        side === "right" ? "-scale-x-100" : ""
      } ${className}`}
    >
      <path
        d="M28 48 C14 42, 7 29, 10 10"
        stroke="#E4BE67"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Laurel leaves */}
      <ellipse cx="11" cy="11" rx="2.4" ry="5" transform="rotate(-14 11 11)" fill="#ECCB7B" />
      <ellipse cx="5.5" cy="18" rx="2.5" ry="5.2" transform="rotate(-38 5.5 18)" fill="#E6C068" />
      <ellipse cx="14.5" cy="19" rx="2.3" ry="4.8" transform="rotate(24 14.5 19)" fill="#F3D991" />
      <ellipse cx="5.5" cy="27.5" rx="2.5" ry="5.2" transform="rotate(-52 5.5 27.5)" fill="#E6C068" />
      <ellipse cx="15" cy="28" rx="2.3" ry="4.8" transform="rotate(14 15 28)" fill="#F3D991" />
      <ellipse cx="9.5" cy="37" rx="2.5" ry="5.2" transform="rotate(-62 9.5 37)" fill="#E6C068" />
      <ellipse cx="18.5" cy="36.5" rx="2.3" ry="4.8" transform="rotate(4 18.5 36.5)" fill="#F3D991" />
      <ellipse cx="18" cy="45" rx="2.4" ry="5" transform="rotate(-74 18 45)" fill="#ECCB7B" />
    </svg>
  );
}

export function FinalGraduationCard({
  onReplay,
  onPlaySfx,
  onSparkle,
  reducedMotion = false,
}: FinalGraduationCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const note = GRADUATION_CONFIG.cardNote;

  useEffect(() => {
    if (reducedMotion) return;
    const t = setTimeout(() => {
      confetti({
        particleCount: 70,
        spread: 85,
        origin: { y: 0.45 },
        colors: ["#F6D98E", "#FFFDF7", "#A9C1EE", "#D5B36B", "#7F96CE"],
        disableForReducedMotion: true,
      });
    }, 260);
    return () => clearTimeout(t);
  }, [reducedMotion]);

  const showToast = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 2200);
  };

  const handleSaveCard = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!cardRef.current || saving) return;
    setSaving(true);
    onPlaySfx("sparkle");
    const ok = await exportCardAsImage(cardRef.current);
    setSaving(false);
    showToast(ok ? "Card saved!" : "Could not save card");
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    onPlaySfx("pop", 1);
    const result = await shareExperience(
      "Graduation Card",
      `${note.headingLine1} ${note.headingLine2} — ${GRADUATION_CONFIG.recipient.fullName}`
    );
    if (result === "copied") {
      showToast("Link copied!");
    } else if (result === "shared") {
      showToast("Shared!");
    }
  };

  const handleReplay = (e: React.MouseEvent) => {
    e.stopPropagation();
    onPlaySfx("pop", 0);
    onReplay();
  };

  return (
    <div className="relative flex-1 w-full flex flex-col items-center justify-between px-3 pb-2.5 pt-1 min-h-0">
      {/* EXPORTABLE STORYBOOK GRADUATION CARD (matches reference design in phone size) */}
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[380px] flex-1 min-h-0 rounded-[28px] overflow-hidden flex flex-col border-[3px] border-[#FFFDF9] shadow-[0_18px_42px_rgba(88,112,164,0.28)]"
        style={{
          background:
            "linear-gradient(165deg, #B9CEF4 0%, #D4E4FB 26%, #E7F0FC 56%, #D0E0F9 84%, #C2D5F5 100%)",
        }}
      >
        {/* Soft dreamy sky bokeh / cloud glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 18% 12%, rgba(255,253,249,0.75) 0%, transparent 42%), radial-gradient(circle at 86% 88%, rgba(255,253,249,0.7) 0%, transparent 45%), radial-gradient(circle at 50% 50%, rgba(255,253,249,0.35) 0%, transparent 65%)",
          }}
        />

        {/* Subtle inner frosted sky frame line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[5px] rounded-[23px] border border-[#FFFDF9]/70"
        />

        {/* TOP-LEFT CORNER: Pastel blue & white floral cluster + sage leaves */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 -left-2 z-20"
        >
          {/* Soft sage leaves behind corner flowers */}
          <svg width="96" height="82" viewBox="0 0 96 82" fill="none">
            <ellipse cx="22" cy="48" rx="16" ry="7" transform="rotate(-30 22 48)" fill="#9EB8A0" opacity="0.82" />
            <ellipse cx="48" cy="22" rx="16" ry="7" transform="rotate(15 48 22)" fill="#A8C0A8" opacity="0.82" />
            <ellipse cx="14" cy="24" rx="14" ry="6" transform="rotate(42 14 24)" fill="#8CA891" opacity="0.72" />
          </svg>
          <PastelBlossom variant="blue" size={44} className="absolute -top-1 left-0" />
          <PastelBlossom variant="white" size={34} className="absolute top-1 left-11" />
          <PastelBlossom variant="blue" size={26} className="absolute top-10 left-1" />
        </div>

        {/* TOP-RIGHT CORNER: Champagne-gold satin ribbon bow */}
        <svg
          aria-hidden="true"
          width="118"
          height="84"
          viewBox="0 0 130 92"
          fill="none"
          className="pointer-events-none absolute -top-1 -right-1 z-30 drop-shadow-[0_4px_8px_rgba(146,122,74,0.28)]"
        >
          <defs>
            <linearGradient id="goldRibbonMain" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF5D4" />
              <stop offset="45%" stopColor="#EED18B" />
              <stop offset="100%" stopColor="#CFA757" />
            </linearGradient>
            <linearGradient id="goldRibbonLight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF9E6" />
              <stop offset="60%" stopColor="#F5DC9B" />
              <stop offset="100%" stopColor="#D7B265" />
            </linearGradient>
          </defs>
          {/* Diagonal ribbon band across corner */}
          <path
            d="M42 -6 L136 58 L136 74 L24 -6 Z"
            fill="url(#goldRibbonMain)"
          />
          {/* Left bow loop */}
          <path
            d="M84 22 C66 2, 42 4, 38 18 C34 30, 58 34, 80 28 Z"
            fill="url(#goldRibbonLight)"
            stroke="#DFBC6E"
            strokeWidth="1"
          />
          {/* Right bow loop */}
          <path
            d="M90 24 C106 6, 124 12, 122 28 C120 40, 102 38, 88 30 Z"
            fill="url(#goldRibbonMain)"
            stroke="#D6B062"
            strokeWidth="1"
          />
          {/* Left ribbon tail */}
          <path
            d="M80 28 C64 34, 48 44, 36 46 L44 36 C56 32, 68 27, 78 24 Z"
            fill="url(#goldRibbonLight)"
          />
          {/* Right ribbon tail */}
          <path
            d="M92 30 C102 42, 114 54, 124 68 L112 66 C103 54, 94 44, 86 33 Z"
            fill="url(#goldRibbonMain)"
          />
          {/* Center bow knot */}
          <rect
            x="78"
            y="18"
            width="14"
            height="14"
            rx="6"
            transform="rotate(24 85 25)"
            fill="url(#goldRibbonLight)"
            stroke="#D5AE5D"
            strokeWidth="1"
          />
        </svg>

        {/* FLOATING GOLDEN STARS AROUND OUTER EDGE */}
        <FloatingStar
          size={28}
          className="absolute top-[13%] left-2.5 z-20"
          delay={0}
          reducedMotion={reducedMotion}
        />
        <GoldSparkle size={14} className="absolute top-[25%] left-2 z-20" />
        <FloatingStar
          size={20}
          className="absolute top-[22%] right-2.5 z-20"
          delay={0.7}
          reducedMotion={reducedMotion}
        />
        <GoldSparkle size={12} className="absolute top-[16%] right-5 z-20" />

        {/* INNER CLOUD-ARCHED IVORY NOTE CARD */}
        <div className="relative z-10 flex-1 min-h-0 mx-2.5 mt-3.5 mb-2.5 flex flex-col">
          {/* Cloud-arched creamy ivory sheet */}
          <div
            className="relative flex-1 min-h-0 rounded-[24px] rounded-t-[36px] flex flex-col justify-between px-4 pt-2.5 pb-2 overflow-visible shadow-[0_10px_28px_rgba(122,148,198,0.28)] border border-[#FFFDF9]"
            style={{
              background:
                "linear-gradient(180deg, #FFFDFB 0%, #FFFBF4 65%, #FFF6E9 100%)",
            }}
          >
            {/* Soft top cloud scallop arch */}
            <svg
              aria-hidden="true"
              viewBox="0 0 340 28"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -top-3.5 left-3 right-3 w-[calc(100%-24px)] h-6"
            >
              <path
                d="M0 28 C18 8, 52 6, 78 14 C112 -4, 228 -4, 262 14 C288 6, 322 8, 340 28 Z"
                fill="#FFFDFB"
              />
            </svg>

            {/* HEADER: Graduation Cap + Golden Laurels + "Congratulations on Your Graduation! ♡" */}
            <div className="relative z-10 flex flex-col items-center text-center pt-0.5 shrink-0">
              {/* Tilted Graduation Cap floating top-left of title */}
              <svg
                width="42"
                height="28"
                viewBox="0 0 54 36"
                fill="none"
                aria-hidden="true"
                className="absolute -top-3 left-[11%] -rotate-12 drop-shadow-[0_3px_4px_rgba(48,58,72,0.22)]"
              >
                <path
                  d="M27 4 L50 13 L27 22 L4 13 Z"
                  fill="#444A54"
                  stroke="#303640"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M14 17 V25 Q27 30 40 25 V17"
                  fill="#373D47"
                />
                {/* Gold tassel on left side like reference */}
                <path
                  d="M12 16 L8 27"
                  stroke="#E8BF63"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <circle cx="8" cy="28.5" r="2.6" fill="#F2CF78" />
              </svg>

              <div className="relative w-full flex items-center justify-center gap-1 px-1">
                <GoldenLaurel side="left" className="shrink-0 -mr-1 opacity-95" />

                <motion.h1
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.16, duration: 0.45 }}
                  className="font-note font-bold text-[#4F3B33] text-center leading-[1.12] -rotate-[1.5deg] text-[clamp(1.22rem,5.4vw,1.52rem)] tracking-[-0.01em]"
                >
                  <span className="block">{note.headingLine1}</span>
                  <span className="block">{note.headingLine2}</span>
                </motion.h1>

                <GoldenLaurel side="right" className="shrink-0 -ml-1 opacity-95" />
              </div>
            </div>

            {/* MIDDLE: Handwritten Personal Note (exact text from reference, sized cleanly for phone) */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.5 }}
              className="relative z-10 mt-2 px-2.5 flex flex-col gap-2 font-note text-[#4A3934] text-[clamp(0.88rem,3.85vw,1.02rem)] leading-[1.36]"
            >
              {/* Tiny decorative stars beside note */}
              <FloatingStar
                size={18}
                className="absolute -left-2 top-8 z-10"
                delay={0.4}
                reducedMotion={reducedMotion}
              />
              <GoldSparkle size={13} className="absolute -right-1 top-14 z-10" />
              {/* Tiny floating blue flower bud on right margin like reference */}
              <svg
                width="20"
                height="16"
                viewBox="0 0 24 20"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -right-1.5 bottom-1 opacity-85"
              >
                <ellipse cx="10" cy="8" rx="6.5" ry="4.5" transform="rotate(20 10 8)" fill="#9CB6E8" />
                <path d="M15 11 L21 15" stroke="#8CA890" strokeWidth="2" strokeLinecap="round" />
              </svg>

              <p className="font-bold text-[#46342E]">{note.salutation}</p>

              {note.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="font-normal">
                  {paragraph}
                </p>
              ))}
            </motion.div>

            {/* LOWER STORYBOOK STAGE: Chibi Graduate Hugging Bouquet + Closing Line */}
            <div className="relative z-20 flex-1 min-h-[148px] w-full flex items-end justify-between mt-1 pt-1">
              {/* Left: Chibi Graduate Holding Bouquet (overlapping bottom-left like reference) */}
              <div className="relative -ml-3 -mb-3 shrink-0 z-20">
                {/* Soft warm glow behind character */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full blur-xl opacity-80"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(255,248,225,0.95) 0%, rgba(196,216,247,0.45) 60%, transparent 80%)",
                  }}
                />
                <GraduateCharacter
                  size={168}
                  holdingBouquet
                  happyEyes
                  interactive
                  onPlaySfx={onPlaySfx}
                  onSparkle={onSparkle}
                  reducedMotion={reducedMotion}
                />
              </div>

              {/* Right: Closing handwritten line + warm sparkles */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.42, duration: 0.45 }}
                className="relative flex-1 flex flex-col items-end justify-end pb-5 pr-1 text-right z-20"
              >
                <GoldSparkle size={14} className="mb-2 mr-2" />
                <p className="font-note font-bold text-[#46342E] text-[clamp(0.95rem,4.1vw,1.1rem)] leading-[1.22]">
                  {note.closing}
                </p>
                <div className="mt-1.5 flex items-center gap-1.5 text-[10px] font-sans font-semibold tracking-wide text-[#7E8EA9]/85">
                  <span>{GRADUATION_CONFIG.recipient.editionStamp}</span>
                </div>
              </motion.div>
            </div>

            {/* BOTTOM FLOWING CHAMPAGNE-GOLD SATIN RIBBON + TINY LAVENDER HEART */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2.5 -left-3 -right-3 h-10 z-10 overflow-visible"
            >
              <svg
                viewBox="0 0 380 44"
                preserveAspectRatio="none"
                className="w-full h-full drop-shadow-[0_3px_5px_rgba(148,125,78,0.2)]"
                fill="none"
              >
                <defs>
                  <linearGradient id="bottomGoldWave" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#F4DC9A" />
                    <stop offset="28%" stopColor="#E4BE6A" />
                    <stop offset="52%" stopColor="#FFF3CE" />
                    <stop offset="78%" stopColor="#E7C472" />
                    <stop offset="100%" stopColor="#F5DEA2" />
                  </linearGradient>
                </defs>
                <path
                  d="M-6 30 C45 36, 98 18, 152 28 C206 38, 255 34, 304 22 C338 14, 362 8, 386 2 L386 14 C358 24, 330 34, 294 37 C238 42, 184 40, 134 36 C82 32, 34 40, -6 38 Z"
                  fill="url(#bottomGoldWave)"
                />
              </svg>

              {/* Tiny pastel lavender heart centered at bottom dip like reference */}
              <svg
                width="18"
                height="16"
                viewBox="0 0 24 22"
                fill="none"
                className="absolute left-1/2 -translate-x-1/2 bottom-2 drop-shadow-[0_2px_3px_rgba(118,128,176,0.35)]"
              >
                <path
                  d="M12 20 C12 20, 2.5 13.8, 2.5 7.4 C2.5 4.2, 5 2, 7.8 2 C9.7 2, 11.2 3.1, 12 4.6 C12.8 3.1, 14.3 2, 16.2 2 C19 2, 21.5 4.2, 21.5 7.4 C21.5 13.8, 12 20, 12 20 Z"
                  fill="#B4B8E4"
                  stroke="#9CA0D4"
                  strokeWidth="1"
                />
                <ellipse cx="7.5" cy="6.5" rx="2" ry="1.2" transform="rotate(-25 7.5 6.5)" fill="#EEF0FF" opacity="0.7" />
              </svg>
            </div>
          </div>
        </div>

        {/* BOTTOM-LEFT & BOTTOM-RIGHT CORNER BLOSSOMS + STARS (matching reference) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1.5 -left-1.5 z-30"
        >
          <PastelBlossom variant="white" size={38} className="relative" />
          <PastelBlossom variant="blue" size={24} className="absolute -top-5 left-1" />
          <FloatingStar
            size={22}
            className="absolute -top-0.5 left-5"
            delay={0.9}
            reducedMotion={reducedMotion}
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1.5 -right-1.5 z-30"
        >
          <PastelBlossom variant="blue" size={40} className="relative" />
          <PastelBlossom variant="white" size={26} className="absolute -top-4 right-5" />
          <GoldSparkle size={12} className="absolute -top-7 right-2" />
        </div>
      </motion.div>

      {/* FEEDBACK TOAST */}
      {feedback && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          role="status"
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#4F3B33] text-[#FFFDF9] text-xs font-semibold shadow-lg inline-flex items-center gap-1.5"
        >
          <Check className="w-3.5 h-3.5 text-[#F6D98E]" />
          <span>{feedback}</span>
        </motion.div>
      )}

      {/* TWO GLOSSY PERIWINKLE-BLUE PILL BUTTONS (exact match to reference) */}
      <div className="relative z-30 w-full max-w-[380px] pt-2.5 flex flex-col items-center gap-1.5 shrink-0">
        <div className="w-full grid grid-cols-2 gap-2.5">
          {/* Save Card (Keep this memory ♡) */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={handleSaveCard}
            disabled={saving}
            className="group relative rounded-full p-[3px] bg-[#FFFDF9] border-[1.8px] border-[#E8CD8F] shadow-[0_7px_18px_rgba(95,120,174,0.28)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5E76B4] disabled:opacity-75"
          >
            <span
              className="flex items-center justify-center gap-2 w-full min-h-[50px] px-3 py-1.5 rounded-full text-[#FFFDF9] shadow-[inset_0_2px_4px_rgba(255,255,255,0.55),inset_0_-2px_5px_rgba(68,88,142,0.35)]"
              style={{
                background:
                  "linear-gradient(180deg, #9BB1E2 0%, #7C93CC 48%, #6B82BE 100%)",
              }}
            >
              <Download className="w-5 h-5 shrink-0 stroke-[2.3] drop-shadow-[0_1px_1px_rgba(52,70,118,0.35)]" />
              <span className="flex flex-col items-center leading-tight text-center">
                <span className="font-display font-bold text-[13.5px] tracking-[0.01em] drop-shadow-[0_1px_1px_rgba(52,70,118,0.35)]">
                  {saving ? "Saving..." : note.saveLabel}
                </span>
                <span className="font-sans font-semibold text-[9.5px] text-[#FFFDF9]/95 whitespace-nowrap">
                  {note.saveSubtitle}
                </span>
              </span>
            </span>
          </motion.button>

          {/* Share (Send to others ♡) */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={handleShare}
            className="group relative rounded-full p-[3px] bg-[#FFFDF9] border-[1.8px] border-[#E8CD8F] shadow-[0_7px_18px_rgba(95,120,174,0.28)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5E76B4]"
          >
            <span
              className="flex items-center justify-center gap-2 w-full min-h-[50px] px-3 py-1.5 rounded-full text-[#FFFDF9] shadow-[inset_0_2px_4px_rgba(255,255,255,0.55),inset_0_-2px_5px_rgba(68,88,142,0.35)]"
              style={{
                background:
                  "linear-gradient(180deg, #9BB1E2 0%, #7C93CC 48%, #6B82BE 100%)",
              }}
            >
              <Share2 className="w-5 h-5 shrink-0 stroke-[2.3] drop-shadow-[0_1px_1px_rgba(52,70,118,0.35)]" />
              <span className="flex flex-col items-center leading-tight text-center">
                <span className="font-display font-bold text-[13.5px] tracking-[0.01em] drop-shadow-[0_1px_1px_rgba(52,70,118,0.35)]">
                  {note.shareLabel}
                </span>
                <span className="font-sans font-semibold text-[9.5px] text-[#FFFDF9]/95 whitespace-nowrap">
                  {note.shareSubtitle}
                </span>
              </span>
            </span>
          </motion.button>
        </div>

        {/* Subtle Replay link to keep the 2-button footer faithful to reference */}
        <button
          type="button"
          onClick={handleReplay}
          aria-label="Replay experience"
          className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-[11px] font-sans font-semibold text-[#4B5D7C]/85 hover:text-[#303A48] bg-[#FFFDF9]/55 hover:bg-[#FFFDF9]/80 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5E76B4]"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Replay experience</span>
        </button>
      </div>
    </div>
  );
}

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

/** Shared warm golden fairy-light bokeh orbs matching memory-study & memory-grad */
function FairyBokehOverlay({
  orbs,
}: {
  orbs: Array<{ left: string; top: string; size: number; opacity: number; blur?: string }>;
}) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {orbs.map((o, i) => (
        <span
          key={i}
          className={`absolute rounded-full ${o.blur ?? "blur-[2px]"}`}
          style={{
            left: o.left,
            top: o.top,
            width: o.size,
            height: o.size,
            opacity: o.opacity,
            background:
              "radial-gradient(circle, #FFFDF5 0%, #FFE8A3 48%, rgba(255,222,130,0) 76%)",
          }}
        />
      ))}
    </div>
  );
}

function DioramaFallbackArt({
  variant,
}: {
  variant?: "study" | "campus" | "diploma" | "sleepy" | "coffee" | "date";
}) {
  if (variant === "sleepy") {
    return (
      <div className="w-full h-full relative overflow-hidden bg-[#9BAFD6] flex flex-col items-center justify-end">
        {/* Softly blurred 3D dreamy sky backdrop graded to cozy twilight pastel */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={GRADUATION_CONFIG.assets.skyBackground}
          alt=""
          className="absolute inset-0 w-full h-full object-cover scale-115 blur-[3px] brightness-[0.84] saturate-[1.08] hue-rotate-[8deg]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(84,104,158,0.48) 0%, rgba(154,174,218,0.22) 52%, rgba(245,237,219,0.42) 100%)",
          }}
        />

        {/* Warm golden fairy-light bokeh orbs */}
        <FairyBokehOverlay
          orbs={[
            { left: "10%", top: "12%", size: 22, opacity: 0.85, blur: "blur-[3px]" },
            { left: "26%", top: "24%", size: 14, opacity: 0.75 },
            { left: "78%", top: "18%", size: 28, opacity: 0.9, blur: "blur-[4px]" },
            { left: "86%", top: "38%", size: 16, opacity: 0.8 },
            { left: "14%", top: "48%", size: 18, opacity: 0.7, blur: "blur-[3px]" },
            { left: "66%", top: "10%", size: 12, opacity: 0.8 },
          ]}
        />

        {/* 3D Matte-Clay Crescent Moon, Golden Stars, and Cozy Cloud Pillow Bed */}
        <svg viewBox="0 0 240 240" className="absolute inset-0 w-full h-full z-[4]" fill="none">
          <defs>
            <radialGradient id="clayMoon3d" cx="35%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#FFFCE6" />
              <stop offset="55%" stopColor="#FCE194" />
              <stop offset="100%" stopColor="#DFB357" />
            </radialGradient>
            <radialGradient id="clayPillow3d" cx="42%" cy="28%" r="75%">
              <stop offset="0%" stopColor="#FFFDF9" />
              <stop offset="60%" stopColor="#F5EAD6" />
              <stop offset="100%" stopColor="#DECBAE" />
            </radialGradient>
            <radialGradient id="clayBlanket3d" cx="45%" cy="22%" r="78%">
              <stop offset="0%" stopColor="#DCE9FB" />
              <stop offset="62%" stopColor="#B5CBEB" />
              <stop offset="100%" stopColor="#8AA6D4" />
            </radialGradient>
            <radialGradient id="clayStar3d" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFF8D4" />
              <stop offset="60%" stopColor="#F6D57E" />
              <stop offset="100%" stopColor="#D6A94D" />
            </radialGradient>
          </defs>

          {/* Soft 3D crescent moon with warm aura */}
          <circle cx="186" cy="48" r="34" fill="#FFF2BE" opacity="0.28" />
          <path
            d="M192 22 C173 25, 162 44, 168 62 C175 79, 195 85, 211 76 C195 76, 183 64, 183 49 C183 37, 186 29, 192 22 Z"
            fill="url(#clayMoon3d)"
          />

          {/* Plump 3D matte-clay floating stars */}
          <path
            d="M46 34 L49 42 L57 44 L49 46 L46 54 L43 46 L35 44 L43 42 Z"
            fill="url(#clayStar3d)"
          />
          <path
            d="M72 64 L74 69 L79 71 L74 73 L72 78 L70 73 L65 71 L70 69 Z"
            fill="url(#clayStar3d)"
          />

          {/* Soft ambient occlusion shadow under cloud bed */}
          <ellipse cx="120" cy="224" rx="102" ry="18" fill="#3B4B6E" opacity="0.22" />

          {/* 3D Matte-Clay Fluffy Cloud Pillow */}
          <ellipse cx="56" cy="186" rx="34" ry="24" fill="url(#clayPillow3d)" />
          <ellipse cx="184" cy="186" rx="34" ry="24" fill="url(#clayPillow3d)" />
          <rect x="34" y="168" width="172" height="54" rx="27" fill="url(#clayPillow3d)" />

          {/* Sculpted 3D Quilted Baby-Blue Blanket tucked at front */}
          <path
            d="M26 196 C54 184, 186 184, 214 196 L218 240 L22 240 Z"
            fill="url(#clayBlanket3d)"
          />
          <path
            d="M36 198 C64 188, 176 188, 204 198"
            stroke="#FFFDF9"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.65"
          />

          {/* Soft 3D embossed Zzz bubbles */}
          <text x="152" y="106" fill="#FFFDF7" fontSize="22" fontWeight="700" fontFamily="var(--font-fredoka)" opacity="0.95">Z</text>
          <text x="171" y="86" fill="#FFEAA7" fontSize="17" fontWeight="700" fontFamily="var(--font-fredoka)" opacity="0.92">z</text>
          <text x="184" y="70" fill="#FFFDF7" fontSize="13" fontWeight="700" fontFamily="var(--font-fredoka)" opacity="0.85">z</text>
        </svg>

        {/* Real 3D Matte-Clay Chibi Character resting happily with closed sleepy-smile eyes */}
        <div className="relative z-10 mb-1 scale-[0.82] origin-bottom drop-shadow-[0_10px_14px_rgba(44,58,92,0.28)]">
          <GraduateCharacter size={184} holdingBouquet interactive={false} happyEyes />
        </div>

        {/* Out-of-focus foreground macro 3D blossoms (signature depth-of-field!) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/flowers/cream-blossom.webp"
          alt=""
          className="pointer-events-none absolute -left-4 -bottom-4 w-16 h-16 object-contain z-20 blur-[1.8px] opacity-90"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/flowers/blue-hydrangea.webp"
          alt=""
          className="pointer-events-none absolute -right-4 -bottom-4 w-16 h-16 object-contain z-20 blur-[1.8px] opacity-90"
        />
      </div>
    );
  }

  if (variant === "coffee") {
    return (
      <div className="w-full h-full relative overflow-hidden bg-[#EFE0CA] flex flex-col items-center justify-end">
        {/* Softly blurred 3D backdrop graded to warm sunlit café cream */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={GRADUATION_CONFIG.assets.skyBackground}
          alt=""
          className="absolute inset-0 w-full h-full object-cover scale-120 blur-[4px] sepia-[0.38] brightness-[1.04] saturate-[1.15]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 28% 22%, rgba(255,248,225,0.82) 0%, rgba(242,222,192,0.42) 55%, rgba(208,176,138,0.52) 100%)",
          }}
        />

        {/* Warm golden café fairy-light bokeh orbs */}
        <FairyBokehOverlay
          orbs={[
            { left: "12%", top: "10%", size: 28, opacity: 0.9, blur: "blur-[4px]" },
            { left: "78%", top: "14%", size: 24, opacity: 0.85, blur: "blur-[3px]" },
            { left: "86%", top: "30%", size: 16, opacity: 0.8 },
            { left: "68%", top: "24%", size: 14, opacity: 0.78 },
            { left: "20%", top: "32%", size: 16, opacity: 0.75 },
          ]}
        />

        {/* Real 3D Matte-Clay Chibi Character behind the café table */}
        <div className="relative z-10 mb-7 -ml-8 scale-[0.8] origin-bottom drop-shadow-[0_10px_14px_rgba(92,66,42,0.26)]">
          <GraduateCharacter size={184} interactive={false} />
        </div>

        {/* Sculpted 3D Matte-Clay Café Table, Steaming Latte Cup & Croissant Foreground */}
        <svg viewBox="0 0 240 240" className="absolute inset-0 w-full h-full z-20 pointer-events-none" fill="none">
          <defs>
            <linearGradient id="cafeTableTop" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#EBD2B0" />
              <stop offset="45%" stopColor="#D8B68B" />
              <stop offset="100%" stopColor="#BE966A" />
            </linearGradient>
            <radialGradient id="clayMug3d" cx="32%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#FFFDF9" />
              <stop offset="60%" stopColor="#F4E9D7" />
              <stop offset="100%" stopColor="#DBC8AE" />
            </radialGradient>
            <radialGradient id="clayCroissant3d" cx="35%" cy="25%" r="72%">
              <stop offset="0%" stopColor="#FCE09B" />
              <stop offset="55%" stopColor="#E6B260" />
              <stop offset="100%" stopColor="#BE843B" />
            </radialGradient>
          </defs>

          {/* 3D Matte-Clay Café Wooden Tabletop */}
          <rect x="0" y="182" width="240" height="58" fill="url(#cafeTableTop)" />
          <rect x="0" y="180" width="240" height="7" rx="3" fill="#F6E5CB" opacity="0.85" />

          {/* Contact shadows on tabletop */}
          <ellipse cx="176" cy="202" rx="30" ry="7" fill="#7D5A38" opacity="0.28" />
          <ellipse cx="52" cy="202" rx="26" ry="6" fill="#7D5A38" opacity="0.24" />

          {/* Soft curling latte steam wisps */}
          <path d="M168 144 Q162 132 169 122" stroke="#FFFDF9" strokeWidth="3.2" strokeLinecap="round" opacity="0.82" />
          <path d="M180 140 Q175 128 182 118" stroke="#FFFDF9" strokeWidth="2.8" strokeLinecap="round" opacity="0.72" />

          {/* 3D Ceramic Saucer & Plump Latte Mug */}
          <ellipse cx="176" cy="197" rx="27" ry="7.5" fill="url(#clayMug3d)" />
          <path d="M196 164 C210 164, 210 185, 196 185" stroke="#EFE1CC" strokeWidth="6.5" strokeLinecap="round" />
          <rect x="152" y="154" width="46" height="42" rx="14" fill="url(#clayMug3d)" />
          {/* Coffee crema rim */}
          <ellipse cx="175" cy="157" rx="19" ry="5.5" fill="#B57E52" />
          {/* Cute heart embossed on mug */}
          <path
            d="M175 182 C175 182, 168 177, 168 172.5 C168 170, 170 168.5, 172 168.5 C173.4 168.5, 174.5 169.4, 175 170.5 C175.5 169.4, 176.6 168.5, 178 168.5 C180 168.5, 182 170, 182 172.5 C182 177, 175 182, 175 182 Z"
            fill="#C78A5F"
          />

          {/* Tiny Cream Plate & Plump 3D Clay Croissant on Left */}
          <ellipse cx="52" cy="197" rx="25" ry="6.5" fill="url(#clayMug3d)" />
          <ellipse cx="52" cy="188" rx="20" ry="11" fill="url(#clayCroissant3d)" />
          <path d="M42 180 Q52 186 46 196 M62 180 Q52 186 58 196" stroke="#B67B34" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
        </svg>

        {/* Out-of-focus foreground macro 3D white blossoms (matching memory-study.webp!) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/flowers/white-daisy.webp"
          alt=""
          className="pointer-events-none absolute -left-5 -top-4 w-16 h-16 object-contain z-30 blur-[2px] opacity-85"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/flowers/cream-blossom.webp"
          alt=""
          className="pointer-events-none absolute -right-5 -bottom-5 w-16 h-16 object-contain z-30 blur-[2px] opacity-85"
        />
      </div>
    );
  }

  if (variant === "date") {
    return (
      <div className="w-full h-full relative overflow-hidden bg-[#F4DCE4] flex flex-col items-center justify-end">
        {/* Softly blurred 3D dreamy sky backdrop graded to warm rosy-golden sunlight */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={GRADUATION_CONFIG.assets.skyBackground}
          alt=""
          className="absolute inset-0 w-full h-full object-cover scale-115 blur-[3px] brightness-[1.04] saturate-[1.12]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(250,206,220,0.48) 0%, rgba(255,244,236,0.28) 55%, rgba(224,238,218,0.52) 100%)",
          }}
        />

        {/* Warm golden sunlit fairy-light bokeh orbs */}
        <FairyBokehOverlay
          orbs={[
            { left: "14%", top: "14%", size: 24, opacity: 0.9, blur: "blur-[3px]" },
            { left: "80%", top: "12%", size: 26, opacity: 0.9, blur: "blur-[4px]" },
            { left: "72%", top: "30%", size: 16, opacity: 0.82 },
            { left: "22%", top: "34%", size: 15, opacity: 0.8 },
            { left: "86%", top: "48%", size: 14, opacity: 0.78 },
          ]}
        />

        {/* 3D Matte-Clay Garden Base Mound + Floating 3D Glossy Pastel Hearts */}
        <svg viewBox="0 0 240 240" className="absolute inset-0 w-full h-full z-[5]" fill="none">
          <defs>
            <radialGradient id="clayParkHill3d" cx="48%" cy="22%" r="76%">
              <stop offset="0%" stopColor="#D7E6CE" />
              <stop offset="60%" stopColor="#AFC9A3" />
              <stop offset="100%" stopColor="#89A87D" />
            </radialGradient>
            <radialGradient id="clayHeartPink3d" cx="35%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#FFE0E8" />
              <stop offset="52%" stopColor="#F59FB6" />
              <stop offset="100%" stopColor="#D97892" />
            </radialGradient>
            <radialGradient id="clayStarGold3d" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFF7D4" />
              <stop offset="58%" stopColor="#F5D37B" />
              <stop offset="100%" stopColor="#D2A547" />
            </radialGradient>
          </defs>

          {/* Soft 3D pastel park meadow mound (matching memory-diploma.webp base!) */}
          <ellipse cx="120" cy="224" rx="145" ry="48" fill="url(#clayParkHill3d)" />
          {/* Ground contact shadow under character */}
          <ellipse cx="120" cy="204" rx="54" ry="12" fill="#4E6648" opacity="0.24" />

          {/* Plump 3D Matte-Clay Floating Hearts */}
          <path
            d="M48 64 C48 64, 34 54, 34 44 C34 38.5, 38.5 35, 43 35 C45.8 35, 47.4 36.6, 48 38.4 C48.6 36.6, 50.2 35, 53 35 C57.5 35, 62 38.5, 62 44 C62 54, 48 64, 48 64 Z"
            fill="url(#clayHeartPink3d)"
          />
          <ellipse cx="42" cy="42" rx="3" ry="1.8" transform="rotate(-25 42 42)" fill="#FFFDF9" opacity="0.7" />

          <path
            d="M192 58 C192 58, 180 50, 180 41.5 C180 37, 183.5 34, 187.5 34 C190 34, 191.4 35.4, 192 37 C192.6 35.4, 194 34, 196.5 34 C200.5 34, 204 37, 204 41.5 C204 50, 192 58, 192 58 Z"
            fill="url(#clayHeartPink3d)"
          />
          <ellipse cx="187" cy="40" rx="2.5" ry="1.5" transform="rotate(-25 187 40)" fill="#FFFDF9" opacity="0.7" />

          {/* Tiny floating 3D golden star */}
          <path
            d="M174 96 L177 103 L184 105 L177 107 L174 114 L171 107 L164 105 L171 103 Z"
            fill="url(#clayStarGold3d)"
          />
        </svg>

        {/* Real 3D Clay Flowers arranged on the meadow around his feet */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/flowers/blue-hydrangea.webp"
          alt=""
          className="pointer-events-none absolute left-3 bottom-4 w-14 h-14 object-contain z-[8] drop-shadow-md"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/flowers/white-daisy.webp"
          alt=""
          className="pointer-events-none absolute right-3 bottom-4 w-13 h-13 object-contain z-[8] drop-shadow-md"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/flowers/pink-rose-3d.png"
          alt=""
          className="pointer-events-none absolute left-10 bottom-2 w-10 h-10 object-contain z-[15] drop-shadow-sm"
        />

        {/* Real 3D Matte-Clay Chibi Graduate holding his bouquet */}
        <div className="relative z-10 mb-2 scale-[0.82] origin-bottom drop-shadow-[0_10px_14px_rgba(72,88,68,0.28)]">
          <GraduateCharacter size={184} holdingBouquet interactive={false} happyEyes />
        </div>

        {/* Out-of-focus foreground macro 3D blossoms (matching memory-diploma.webp!) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/flowers/pink-rose-3d.png"
          alt=""
          className="pointer-events-none absolute -right-3 -bottom-3 w-14 h-14 object-contain z-20 blur-[2px] opacity-90"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/flowers/cream-blossom.webp"
          alt=""
          className="pointer-events-none absolute -left-4 -bottom-4 w-15 h-15 object-contain z-20 blur-[2px] opacity-85"
        />
      </div>
    );
  }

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
        enlarged ? "w-[min(86vw,340px)]" : "w-[276px] sm:w-[296px]"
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
          className="absolute w-[268px] sm:w-[288px] h-[332px] rounded-2xl bg-[#F5EDDB]/90 border border-[#E8D8B5] shadow-md rotate-[5deg] translate-x-2 translate-y-1 pointer-events-none"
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

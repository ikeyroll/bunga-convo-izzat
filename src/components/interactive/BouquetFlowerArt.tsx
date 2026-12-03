"use client";

import React from "react";
import type { FlowerType } from "@/config/graduation";

interface BouquetFlowerArtProps {
  type: FlowerType;
  size?: number;
  /** Show the cute sculpted stem + leaves (used when floating/tappable before entering the bouquet) */
  withStem?: boolean;
  className?: string;
}

/**
 * Razor-sharp 3D matte-clay flower illustrations matching the exact 5 flowers
 * inside graduate-bouquet.webp:
 * 1. lavender      (pastel purple clay lavender sprig)
 * 2. pink-rose     (plump spiral pastel-pink clay rose)
 * 3. yellow-rose   (plump spiral butter-yellow clay rose)
 * 4. white-daisy   (10-petal plump white clay daisy with sunny yellow center)
 * 5. blue-hydrangea (lush sky-blue 4-petal clay hydrangea cluster with pale-yellow centers)
 */
export function BouquetFlowerArt({
  type,
  size = 86,
  withStem = false,
  className = "",
}: BouquetFlowerArtProps) {
  const uid = `${type}-${withStem ? "s" : "b"}`;

  if (type === "lavender") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        className={`select-none ${className}`}
      >
        <defs>
          <radialGradient id={`lav-${uid}`} cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#DFCEF7" />
            <stop offset="55%" stopColor="#B89CE4" />
            <stop offset="100%" stopColor="#8E72C2" />
          </radialGradient>
          <radialGradient id={`leaf-${uid}`} cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#B0CAA5" />
            <stop offset="65%" stopColor="#82A37A" />
            <stop offset="100%" stopColor="#62835B" />
          </radialGradient>
        </defs>

        {/* Attached stem + sculpted leaves when floating */}
        {withStem && (
          <g>
            <path
              d="M50 56 C50 70, 50 82, 50 93"
              stroke="#7A9C72"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M48 76 C35 66, 22 67, 19 75 C23 84, 36 85, 48 78 Z"
              fill={`url(#leaf-${uid})`}
            />
            <path
              d="M52 75 C65 65, 78 66, 81 74 C77 83, 64 84, 52 77 Z"
              fill={`url(#leaf-${uid})`}
            />
          </g>
        )}

        {/* Sculpted 3D matte-clay lavender sprig buds */}
        <g transform={withStem ? "translate(0, -4)" : "translate(0, 6)"}>
          {/* Inner stem */}
          <path d="M50 18 L50 66" stroke="#809E77" strokeWidth="4.5" strokeLinecap="round" />
          {/* Top tip bud */}
          <ellipse cx="50" cy="18" rx="7.5" ry="10.5" fill={`url(#lav-${uid})`} />
          {/* Upper pair */}
          <ellipse cx="41" cy="29" rx="8" ry="10" transform="rotate(-24 41 29)" fill={`url(#lav-${uid})`} />
          <ellipse cx="59" cy="29" rx="8" ry="10" transform="rotate(24 59 29)" fill={`url(#lav-${uid})`} />
          {/* Mid-center */}
          <ellipse cx="50" cy="36" rx="8.5" ry="9.5" fill={`url(#lav-${uid})`} />
          {/* Middle pair */}
          <ellipse cx="39" cy="43" rx="8.5" ry="10.5" transform="rotate(-28 39 43)" fill={`url(#lav-${uid})`} />
          <ellipse cx="61" cy="43" rx="8.5" ry="10.5" transform="rotate(28 61 43)" fill={`url(#lav-${uid})`} />
          {/* Lower pair */}
          <ellipse cx="41" cy="56" rx="8" ry="9.5" transform="rotate(-22 41 56)" fill={`url(#lav-${uid})`} />
          <ellipse cx="59" cy="56" rx="8" ry="9.5" transform="rotate(22 59 56)" fill={`url(#lav-${uid})`} />
          <ellipse cx="50" cy="51" rx="8" ry="9" fill={`url(#lav-${uid})`} />
        </g>
      </svg>
    );
  }

  if (type === "pink-rose") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        className={`select-none ${className}`}
      >
        <defs>
          <radialGradient id={`prOuter-${uid}`} cx="36%" cy="28%" r="74%">
            <stop offset="0%" stopColor="#FFE1EA" />
            <stop offset="55%" stopColor="#F8B7C9" />
            <stop offset="100%" stopColor="#DF8DA4" />
          </radialGradient>
          <radialGradient id={`prMid-${uid}`} cx="38%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#FFD2DF" />
            <stop offset="55%" stopColor="#F4A0B8" />
            <stop offset="100%" stopColor="#D67A95" />
          </radialGradient>
          <radialGradient id={`prCore-${uid}`} cx="40%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#FFB8CC" />
            <stop offset="65%" stopColor="#EB84A1" />
            <stop offset="100%" stopColor="#C96481" />
          </radialGradient>
          <radialGradient id={`leaf-${uid}`} cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#B0CAA5" />
            <stop offset="65%" stopColor="#82A37A" />
            <stop offset="100%" stopColor="#62835B" />
          </radialGradient>
        </defs>

        {withStem && (
          <g>
            <path d="M50 64 L50 93" stroke="#7A9C72" strokeWidth="6" strokeLinecap="round" />
            <path d="M48 79 C35 69, 22 70, 19 78 C23 87, 36 88, 48 81 Z" fill={`url(#leaf-${uid})`} />
            <path d="M52 78 C65 68, 78 69, 81 77 C77 86, 64 87, 52 80 Z" fill={`url(#leaf-${uid})`} />
          </g>
        )}

        <g transform={withStem ? "translate(0, -7)" : "translate(0, 2)"}>
          {/* Sculpted outer petals forming plump matte-clay rose */}
          <circle cx="50" cy="48" r="31" fill={`url(#prOuter-${uid})`} />
          <ellipse cx="32" cy="48" rx="15" ry="21" transform="rotate(-14 32 48)" fill={`url(#prOuter-${uid})`} />
          <ellipse cx="68" cy="48" rx="15" ry="21" transform="rotate(14 68 48)" fill={`url(#prOuter-${uid})`} />
          <ellipse cx="50" cy="64" rx="22" ry="14" fill={`url(#prOuter-${uid})`} />
          <ellipse cx="50" cy="31" rx="21" ry="13" fill={`url(#prOuter-${uid})`} />

          {/* Middle curled clay petals */}
          <circle cx="50" cy="47" r="22" fill={`url(#prMid-${uid})`} />
          <path
            d="M31 46 C32 30, 52 24, 65 34 C74 42, 71 60, 56 66 C42 70, 28 60, 31 46 Z"
            fill={`url(#prMid-${uid})`}
            stroke="#DF8CA4"
            strokeWidth="2.2"
          />

          {/* Inner spiral clay swirl */}
          <circle cx="50" cy="46" r="14" fill={`url(#prCore-${uid})`} />
          <path
            d="M42 46 C42 38, 53 35, 58 42 C62 48, 56 56, 48 55 C42 54, 41 47, 46 44 C50 42, 54 45, 52 49"
            stroke="#C96A86"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
            opacity="0.72"
          />
          {/* Soft matte highlight */}
          <path
            d="M35 34 C42 28, 54 27, 62 32"
            stroke="#FFF5F8"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>
      </svg>
    );
  }

  if (type === "yellow-rose") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        className={`select-none ${className}`}
      >
        <defs>
          <radialGradient id={`yrOuter-${uid}`} cx="36%" cy="28%" r="74%">
            <stop offset="0%" stopColor="#FFF7CC" />
            <stop offset="55%" stopColor="#F9DF82" />
            <stop offset="100%" stopColor="#DEB84D" />
          </radialGradient>
          <radialGradient id={`yrMid-${uid}`} cx="38%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#FFF1B0" />
            <stop offset="55%" stopColor="#F5D062" />
            <stop offset="100%" stopColor="#D3A73A" />
          </radialGradient>
          <radialGradient id={`yrCore-${uid}`} cx="40%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#FFE88A" />
            <stop offset="65%" stopColor="#EBBF44" />
            <stop offset="100%" stopColor="#C99628" />
          </radialGradient>
          <radialGradient id={`leaf-${uid}`} cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#B0CAA5" />
            <stop offset="65%" stopColor="#82A37A" />
            <stop offset="100%" stopColor="#62835B" />
          </radialGradient>
        </defs>

        {withStem && (
          <g>
            <path d="M50 64 L50 93" stroke="#7A9C72" strokeWidth="6" strokeLinecap="round" />
            <path d="M48 79 C35 69, 22 70, 19 78 C23 87, 36 88, 48 81 Z" fill={`url(#leaf-${uid})`} />
            <path d="M52 78 C65 68, 78 69, 81 77 C77 86, 64 87, 52 80 Z" fill={`url(#leaf-${uid})`} />
          </g>
        )}

        <g transform={withStem ? "translate(0, -7)" : "translate(0, 2)"}>
          <circle cx="50" cy="48" r="30" fill={`url(#yrOuter-${uid})`} />
          <ellipse cx="32" cy="48" rx="14" ry="20" transform="rotate(-14 32 48)" fill={`url(#yrOuter-${uid})`} />
          <ellipse cx="68" cy="48" rx="14" ry="20" transform="rotate(14 68 48)" fill={`url(#yrOuter-${uid})`} />
          <ellipse cx="50" cy="63" rx="21" ry="13" fill={`url(#yrOuter-${uid})`} />
          <ellipse cx="50" cy="32" rx="20" ry="12" fill={`url(#yrOuter-${uid})`} />

          <path
            d="M32 46 C33 31, 52 25, 64 35 C73 43, 70 59, 56 65 C43 69, 29 59, 32 46 Z"
            fill={`url(#yrMid-${uid})`}
            stroke="#D9B043"
            strokeWidth="2.2"
          />
          <circle cx="50" cy="46" r="13.5" fill={`url(#yrCore-${uid})`} />
          <path
            d="M42 46 C42 38, 53 35, 58 42 C62 48, 56 56, 48 55 C42 54, 41 47, 46 44 C50 42, 54 45, 52 49"
            stroke="#C29124"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
            opacity="0.72"
          />
          <path
            d="M35 34 C42 28, 54 27, 62 32"
            stroke="#FFFDF0"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.75"
          />
        </g>
      </svg>
    );
  }

  if (type === "white-daisy") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        className={`select-none ${className}`}
      >
        <defs>
          <radialGradient id={`wdPetal-${uid}`} cx="38%" cy="25%" r="75%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#F5F3EE" />
            <stop offset="100%" stopColor="#DCDAD2" />
          </radialGradient>
          <radialGradient id={`wdCenter-${uid}`} cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#FFF2A6" />
            <stop offset="55%" stopColor="#F9D55C" />
            <stop offset="100%" stopColor="#DCAD30" />
          </radialGradient>
          <radialGradient id={`leaf-${uid}`} cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#B0CAA5" />
            <stop offset="65%" stopColor="#82A37A" />
            <stop offset="100%" stopColor="#62835B" />
          </radialGradient>
        </defs>

        {withStem && (
          <g>
            <path d="M50 64 L50 93" stroke="#7A9C72" strokeWidth="6" strokeLinecap="round" />
            <path d="M48 79 C35 69, 22 70, 19 78 C23 87, 36 88, 48 81 Z" fill={`url(#leaf-${uid})`} />
            <path d="M52 78 C65 68, 78 69, 81 77 C77 86, 64 87, 52 80 Z" fill={`url(#leaf-${uid})`} />
          </g>
        )}

        <g transform={withStem ? "translate(0, -7)" : "translate(0, 2)"}>
          {/* 10 plump white 3D clay daisy petals matching graduate-bouquet.webp */}
          {Array.from({ length: 10 }).map((_, i) => (
            <ellipse
              key={i}
              cx="50"
              cy="24"
              rx="8.5"
              ry="16.5"
              transform={`rotate(${i * 36} 50 48)`}
              fill={`url(#wdPetal-${uid})`}
              stroke="#E2DFD7"
              strokeWidth="0.9"
            />
          ))}
          {/* Sunny yellow domed clay center */}
          <circle cx="50" cy="48" r="12.5" fill={`url(#wdCenter-${uid})`} />
          <ellipse cx="46" cy="44" rx="4.2" ry="2.4" transform="rotate(-24 46 44)" fill="#FFFCE0" opacity="0.72" />
        </g>
      </svg>
    );
  }

  // blue-hydrangea
  const florets = [
    { x: 50, y: 29, r: 12 },
    { x: 33, y: 39, r: 12 },
    { x: 67, y: 39, r: 12 },
    { x: 50, y: 47, r: 13 },
    { x: 32, y: 57, r: 12 },
    { x: 68, y: 57, r: 12 },
    { x: 50, y: 65, r: 12 },
  ];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={`select-none ${className}`}
    >
      <defs>
        <radialGradient id={`bhPetal-${uid}`} cx="35%" cy="28%" r="74%">
          <stop offset="0%" stopColor="#CFE2FA" />
          <stop offset="55%" stopColor="#94B8EB" />
          <stop offset="100%" stopColor="#6C94D1" />
        </radialGradient>
        <radialGradient id={`leaf-${uid}`} cx="35%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#B0CAA5" />
          <stop offset="65%" stopColor="#82A37A" />
          <stop offset="100%" stopColor="#62835B" />
        </radialGradient>
      </defs>

      {withStem && (
        <g>
          <path d="M50 66 L50 93" stroke="#7A9C72" strokeWidth="6" strokeLinecap="round" />
          <path d="M48 79 C35 69, 22 70, 19 78 C23 87, 36 88, 48 81 Z" fill={`url(#leaf-${uid})`} />
          <path d="M52 78 C65 68, 78 69, 81 77 C77 86, 64 87, 52 80 Z" fill={`url(#leaf-${uid})`} />
        </g>
      )}

      <g transform={withStem ? "translate(0, -6)" : "translate(0, 2)"}>
        {/* Soft matte blue base behind cluster */}
        <circle cx="50" cy="48" r="26" fill="#7CA2DB" opacity="0.55" />
        {florets.map((f, idx) => (
          <g key={idx} transform={`translate(${f.x}, ${f.y})`}>
            <circle cx="0" cy={-f.r * 0.45} r={f.r * 0.56} fill={`url(#bhPetal-${uid})`} />
            <circle cx={f.r * 0.45} cy="0" r={f.r * 0.56} fill={`url(#bhPetal-${uid})`} />
            <circle cx="0" cy={f.r * 0.45} r={f.r * 0.56} fill={`url(#bhPetal-${uid})`} />
            <circle cx={-f.r * 0.45} cy="0" r={f.r * 0.56} fill={`url(#bhPetal-${uid})`} />
            {/* Tiny butter-yellow pearl center matching graduate-bouquet.webp */}
            <circle cx="0" cy="0" r={f.r * 0.24} fill="#F8E28D" />
          </g>
        ))}
      </g>
    </svg>
  );
}

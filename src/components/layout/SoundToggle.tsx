"use client";

import React from "react";
import { Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";

interface SoundToggleProps {
  enabled: boolean;
  onToggle: () => void;
}

export function SoundToggle({ enabled, onToggle }: SoundToggleProps) {
  return (
    <motion.button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      whileTap={{ scale: 0.9 }}
      aria-label={enabled ? "Mute sound effects and music" : "Enable sound effects and music"}
      aria-pressed={enabled}
      className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center bg-[#FFFDF7]/85 backdrop-blur-md border border-[#FFFDF7] text-[#303A48] shadow-[0_6px_16px_rgba(48,58,72,0.14)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B36B]"
    >
      {enabled ? (
        <Volume2 className="w-5 h-5 text-[#303A48]" strokeWidth={2.2} />
      ) : (
        <VolumeX className="w-5 h-5 text-[#303A48]/55" strokeWidth={2.2} />
      )}
    </motion.button>
  );
}

"use client";

import { useCallback, useEffect, useState } from "react";
import { GRADUATION_CONFIG } from "@/config/graduation";
import { soundEngine, type SoundEffectName } from "@/lib/soundEngine";

export function useAudio() {
  const [enabled, setEnabled] = useState<boolean>(
    GRADUATION_CONFIG.audio.defaultEnabled
  );

  useEffect(() => {
    soundEngine.setEnabled(enabled);
  }, [enabled]);

  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        soundEngine.pauseForHidden();
      } else {
        soundEngine.resumeFromVisible();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      soundEngine.pauseForHidden();
    };
  }, []);

  const toggleSound = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      if (next) {
        soundEngine.unlockAndStartMusic();
        soundEngine.play("pop", 0);
      }
      return next;
    });
  }, []);

  const playSfx = useCallback(
    (name: SoundEffectName, variantIndex = 0) => {
      if (!enabled) return;
      soundEngine.play(name, variantIndex);
    },
    [enabled]
  );

  const unlockAudio = useCallback(() => {
    if (!enabled) return;
    soundEngine.unlockAndStartMusic();
  }, [enabled]);

  return {
    soundEnabled: enabled,
    toggleSound,
    playSfx,
    unlockAudio,
  };
}

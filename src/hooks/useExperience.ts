"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { GRADUATION_CONFIG, type FlowerType } from "@/config/graduation";

export type ExperienceScene =
  | "delivery"
  | "reveal"
  | "flowers"
  | "memories"
  | "final";

export const SCENE_ORDER: ExperienceScene[] = [
  "delivery",
  "reveal",
  "flowers",
  "memories",
  "final",
];

export function useExperience() {
  const [scene, setScene] = useState<ExperienceScene>("delivery");
  const [tapCount, setTapCount] = useState<number>(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const param = new URLSearchParams(window.location.search).get("scene");
    if (param && SCENE_ORDER.includes(param as ExperienceScene)) {
      const raf = requestAnimationFrame(() => {
        setScene(param as ExperienceScene);
      });
      return () => cancelAnimationFrame(raf);
    }
  }, []);
  const [isOpeningBox, setIsOpeningBox] = useState<boolean>(false);
  const [collectedFlowers, setCollectedFlowers] = useState<FlowerType[]>([]);
  const [bouquetCompleted, setBouquetCompleted] = useState<boolean>(false);

  // Guard against double-taps skipping states
  const lastTapTimeRef = useRef<number>(0);
  const transitionLockRef = useRef<boolean>(false);

  const goToScene = useCallback((next: ExperienceScene) => {
    if (transitionLockRef.current) return;
    transitionLockRef.current = true;
    setScene(next);
    setTimeout(() => {
      transitionLockRef.current = false;
    }, 350);
  }, []);

  const registerBoxTap = useCallback((): {
    accepted: boolean;
    newTapCount: number;
    opened: boolean;
  } => {
    const now = Date.now();
    if (
      scene !== "delivery" ||
      isOpeningBox ||
      now - lastTapTimeRef.current < 280
    ) {
      return { accepted: false, newTapCount: tapCount, opened: false };
    }
    lastTapTimeRef.current = now;

    const nextCount = Math.min(tapCount + 1, GRADUATION_CONFIG.tapsRequired);
    setTapCount(nextCount);

    if (nextCount >= GRADUATION_CONFIG.tapsRequired) {
      setIsOpeningBox(true);
      return { accepted: true, newTapCount: nextCount, opened: true };
    }

    return { accepted: true, newTapCount: nextCount, opened: false };
  }, [scene, isOpeningBox, tapCount]);

  const completeBoxOpening = useCallback(() => {
    setIsOpeningBox(false);
    setScene("reveal");
  }, []);

  const collectFlower = useCallback(
    (flowerId: FlowerType): { added: boolean; total: number } => {
      if (collectedFlowers.includes(flowerId)) {
        return { added: false, total: collectedFlowers.length };
      }
      const next = [...collectedFlowers, flowerId];
      setCollectedFlowers(next);
      if (next.length >= GRADUATION_CONFIG.flowers.length) {
        setTimeout(() => {
          setBouquetCompleted(true);
        }, 1050);
      }
      return { added: true, total: next.length };
    },
    [collectedFlowers]
  );

  const advanceFromFlowers = useCallback(() => {
    const hasMemories =
      GRADUATION_CONFIG.enablePhotoMemories &&
      GRADUATION_CONFIG.photos.length > 0;
    goToScene(hasMemories ? "memories" : "final");
  }, [goToScene]);

  const replay = useCallback(() => {
    transitionLockRef.current = false;
    lastTapTimeRef.current = 0;
    setTapCount(0);
    setIsOpeningBox(false);
    setCollectedFlowers([]);
    setBouquetCompleted(false);
    setScene("delivery");
  }, []);

  const sceneIndex = SCENE_ORDER.indexOf(scene);

  return {
    scene,
    sceneIndex,
    tapCount,
    isOpeningBox,
    collectedFlowers,
    bouquetCompleted,
    goToScene,
    registerBoxTap,
    completeBoxOpening,
    collectFlower,
    advanceFromFlowers,
    replay,
  };
}

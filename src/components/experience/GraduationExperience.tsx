"use client";

import React, { useCallback, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { SCENE_ORDER, useExperience } from "@/hooks/useExperience";
import { useAudio } from "@/hooks/useAudio";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SceneContainer } from "@/components/layout/SceneContainer";
import { SceneTransition } from "@/components/layout/SceneTransition";
import { SoundToggle } from "@/components/layout/SoundToggle";
import { ProgressIndicator } from "@/components/layout/ProgressIndicator";
import { MysteryDelivery } from "@/components/experience/MysteryDelivery";
import { CollectibleReveal } from "@/components/experience/CollectibleReveal";
import { FlowerGarden } from "@/components/experience/FlowerGarden";
import { PhotoMemories } from "@/components/experience/PhotoMemories";
import { FinalGraduationCard } from "@/components/experience/FinalGraduationCard";
import {
  ParticleEffects,
  type SparkleBurst,
} from "@/components/interactive/ParticleEffects";

export function GraduationExperience() {
  const {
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
  } = useExperience();

  const { soundEnabled, toggleSound, playSfx, unlockAudio } = useAudio();
  const reducedMotion = useReducedMotion();

  const [bursts, setBursts] = useState<SparkleBurst[]>([]);
  const burstIdRef = useRef(0);

  const spawnSparkle = useCallback(
    (x: number, y: number) => {
      if (reducedMotion) return;
      const id = ++burstIdRef.current;
      setBursts((prev) => [...prev.slice(-5), { id, x, y }]);
      setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 680);
    },
    [reducedMotion]
  );

  const handleBoxTap = useCallback(
    (x?: number, y?: number) => {
      unlockAudio();
      const result = registerBoxTap();
      if (!result.accepted) return;

      if (typeof x === "number" && typeof y === "number") {
        spawnSparkle(x, y);
      }

      if (result.opened) {
        playSfx("boxOpen");
        if (!reducedMotion) {
          confetti({
            particleCount: 70,
            spread: 80,
            origin: { y: 0.52 },
            colors: ["#F6D98E", "#FFFDF7", "#CADDF5", "#D5B36B", "#91AA8A"],
            disableForReducedMotion: true,
          });
        }
        setTimeout(() => {
          completeBoxOpening();
        }, 760);
      } else if (result.newTapCount === 1) {
        playSfx("pop", 0);
        playSfx("rustle");
      } else {
        playSfx("pop", 2);
        playSfx("sparkle");
      }
    },
    [
      unlockAudio,
      registerBoxTap,
      spawnSparkle,
      playSfx,
      reducedMotion,
      completeBoxOpening,
    ]
  );

  return (
    <>
      <ParticleEffects bursts={bursts} reducedMotion={reducedMotion} />

      <SceneContainer
        reducedMotion={reducedMotion}
        onBackgroundTap={(x, y) => {
          unlockAudio();
          spawnSparkle(x, y);
        }}
        topBar={
          <>
            <SoundToggle enabled={soundEnabled} onToggle={toggleSound} />
            <ProgressIndicator
              current={sceneIndex}
              total={SCENE_ORDER.length}
            />
          </>
        }
      >
        <SceneTransition sceneKey={scene}>
          {scene === "delivery" && (
            <MysteryDelivery
              tapCount={tapCount}
              isOpening={isOpeningBox}
              onBoxTap={handleBoxTap}
              reducedMotion={reducedMotion}
            />
          )}

          {scene === "reveal" && (
            <CollectibleReveal
              onContinue={() => goToScene("flowers")}
              onPlaySfx={playSfx}
              onSparkle={spawnSparkle}
              reducedMotion={reducedMotion}
            />
          )}

          {scene === "flowers" && (
            <FlowerGarden
              collectedFlowers={collectedFlowers}
              bouquetCompleted={bouquetCompleted}
              onCollectFlower={(id) => collectFlower(id)}
              onContinue={advanceFromFlowers}
              onPlaySfx={playSfx}
              onSparkle={spawnSparkle}
              reducedMotion={reducedMotion}
            />
          )}

          {scene === "memories" && (
            <PhotoMemories
              onContinue={() => goToScene("final")}
              onPlaySfx={playSfx}
              reducedMotion={reducedMotion}
            />
          )}

          {scene === "final" && (
            <FinalGraduationCard
              onReplay={replay}
              onPlaySfx={playSfx}
              onSparkle={spawnSparkle}
              reducedMotion={reducedMotion}
            />
          )}
        </SceneTransition>
      </SceneContainer>
    </>
  );
}

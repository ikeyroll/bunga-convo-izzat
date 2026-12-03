"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SCENE_VARIANTS } from "@/lib/animations";

interface SceneTransitionProps {
  sceneKey: string;
  children: React.ReactNode;
}

export function SceneTransition({ sceneKey, children }: SceneTransitionProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={sceneKey}
        variants={SCENE_VARIANTS}
        initial="initial"
        animate="animate"
        exit="exit"
        className="w-full h-full flex flex-col"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

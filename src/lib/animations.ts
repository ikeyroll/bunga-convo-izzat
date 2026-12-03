import type { Transition } from "framer-motion";

export const SPRING_BOUNCY: Transition = {
  type: "spring",
  stiffness: 340,
  damping: 18,
  mass: 0.85,
};

export const SPRING_GENTLE: Transition = {
  type: "spring",
  stiffness: 200,
  damping: 24,
  mass: 0.9,
};

export const SPRING_SNAPPY: Transition = {
  type: "spring",
  stiffness: 420,
  damping: 26,
};

export const SCENE_VARIANTS = {
  initial: { opacity: 0, scale: 0.96, y: 14 },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: {
    opacity: 0,
    scale: 1.03,
    y: -12,
    transition: { duration: 0.35, ease: [0.4, 0, 1, 1] as const },
  },
};

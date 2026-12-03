export type FlowerType =
  | "lavender"
  | "pink-rose"
  | "yellow-rose"
  | "white-daisy"
  | "blue-hydrangea";

export interface CollectibleFlowerConfig {
  id: FlowerType;
  label: string;
  /** Position percentages inside the garden playfield */
  x: number;
  y: number;
  rotation: number;
  swayDuration: number;
  swayDelay: number;
  petalColor: string;
}

export interface PhotoMemoryItem {
  id: string;
  /** Optional real photo path in /public/assets/photos/. Leave empty to render the illustrated collectible diorama scene. */
  src?: string;
  illustrationVariant?: "study" | "campus" | "diploma" | "sleepy" | "coffee" | "date";
  label: string;
  rotation: number;
  sticker: "cap" | "star" | "flower" | "diploma";
}

export const GRADUATION_CONFIG = {
  recipient: {
    greeting: "Congrats,",
    shortName: "Khairol Izzat",
    fullName: "Khairol Izzat Firdaus Bin Khairol Hisam",
    occasion: "Diploma Graduation",
    editionLabel: "Diploma Edition",
    revealTitle: "SECRET RARE",
    revealSubtitle: "Diploma Graduate Edition",
    year: "2026",
    editionStamp: "2026 · Diploma Edition",
    serialNumber: "001 / 001",
  },
  cardNote: {
    headingLine1: "Congratulations",
    headingLine2: "on Your Graduation! ♡",
    salutation: "Dearest Brother,",
    paragraphs: [
      "Congratulations on completing your diploma! ♡",
      "I'm so proud of your hard work, perseverance, and growth. This is a big milestone, and I can't wait to see all the amazing things you'll do next!",
    ],
    closing: "Always cheering for you! ♡",
    saveLabel: "Save Card",
    saveSubtitle: "(Keep this memory ♡)",
    shareLabel: "Share",
    shareSubtitle: "(Send to others ♡)",
  },
  palette: {
    powderBlue: "#A5BBD4",
    babyBlue: "#CADDF5",
    vanillaCream: "#F5EDDB",
    butterYellow: "#F6D98E",
    softWhite: "#FFFDF7",
    sageGreen: "#91AA8A",
    champagneGold: "#D5B36B",
    midnightBlue: "#303A48",
  },
  tapsRequired: 3,
  flowers: [
    {
      id: "lavender",
      label: "Lavender",
      x: 15,
      y: 27,
      rotation: -10,
      swayDuration: 3.6,
      swayDelay: 0,
      petalColor: "#C3A8E8",
    },
    {
      id: "pink-rose",
      label: "Pink Rose",
      x: 50,
      y: 10,
      rotation: -4,
      swayDuration: 3.4,
      swayDelay: 0.6,
      petalColor: "#F6B8C8",
    },
    {
      id: "yellow-rose",
      label: "Yellow Rose",
      x: 85,
      y: 27,
      rotation: 8,
      swayDuration: 4.1,
      swayDelay: 0.4,
      petalColor: "#F8DF8B",
    },
    {
      id: "white-daisy",
      label: "White Daisy",
      x: 15,
      y: 76,
      rotation: -6,
      swayDuration: 3.9,
      swayDelay: 0.8,
      petalColor: "#FFFDF7",
    },
    {
      id: "blue-hydrangea",
      label: "Blue Hydrangea",
      x: 85,
      y: 76,
      rotation: 6,
      swayDuration: 4.3,
      swayDelay: 0.2,
      petalColor: "#A9C6F0",
    },
  ] as CollectibleFlowerConfig[],
  /**
   * Replace these diorama illustrations with 3-5 real photographs placed in
   * `public/assets/photos/` (e.g. "/assets/photos/brother-1.jpg") anytime.
   * Set `enablePhotoMemories: false` to auto-skip Scene 5.
   */
  enablePhotoMemories: true,
  photos: [
    {
      id: "study-days",
      src: "/assets/photos/memory-study.webp",
      illustrationVariant: "study",
      label: "Study Days",
      rotation: -3,
      sticker: "star",
    },
    {
      id: "graduation-day",
      src: "/assets/photos/memory-grad.webp",
      illustrationVariant: "campus",
      label: "Graduation Day",
      rotation: 1.5,
      sticker: "cap",
    },
    {
      id: "diploma-complete",
      src: "/assets/photos/memory-diploma.webp",
      illustrationVariant: "diploma",
      label: "Diploma Complete",
      rotation: -1.5,
      sticker: "diploma",
    },
    {
      id: "sleepy-day",
      illustrationVariant: "sleepy",
      label: "Sleepy Day",
      rotation: 2.2,
      sticker: "star",
    },
    {
      id: "coffee-day",
      illustrationVariant: "coffee",
      label: "Coffee Day",
      rotation: -2.4,
      sticker: "flower",
    },
    {
      id: "date-day",
      illustrationVariant: "date",
      label: "Date Day",
      rotation: 1.8,
      sticker: "star",
    },
  ] as PhotoMemoryItem[],
  assets: {
    skyBackground: "/assets/backgrounds/dreamy-sky.webp",
    graduateCharacter: "/assets/characters/graduate-chibi.webp",
    graduateWithBouquet: "/assets/characters/graduate-bouquet.webp",
    graduateCardHug: "/assets/characters/graduate-bouquet.webp",
    mysteryBox: "/assets/mystery-box/mystery-box-3d.webp",
  },
  audio: {
    defaultEnabled: true,
    musicVolume: 0.16,
    sfxVolume: 0.32,
  },
} as const;

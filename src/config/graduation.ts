export type FlowerType =
  | "sunflower"
  | "white-daisy"
  | "blue-hydrangea"
  | "white-tulip"
  | "cream-blossom";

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
  illustrationVariant?: "study" | "campus" | "diploma";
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
      id: "sunflower",
      label: "Sunflower",
      x: 15,
      y: 27,
      rotation: -8,
      swayDuration: 3.6,
      swayDelay: 0,
      petalColor: "#F6D98E",
    },
    {
      id: "white-daisy",
      label: "White Daisy",
      x: 85,
      y: 27,
      rotation: 9,
      swayDuration: 4.1,
      swayDelay: 0.4,
      petalColor: "#FFFDF7",
    },
    {
      id: "blue-hydrangea",
      label: "Blue Hydrangea",
      x: 15,
      y: 76,
      rotation: -5,
      swayDuration: 3.9,
      swayDelay: 0.8,
      petalColor: "#CADDF5",
    },
    {
      id: "white-tulip",
      label: "White Tulip",
      x: 85,
      y: 76,
      rotation: 7,
      swayDuration: 4.4,
      swayDelay: 0.2,
      petalColor: "#F5EDDB",
    },
    {
      id: "cream-blossom",
      label: "Cream Blossom",
      x: 50,
      y: 10,
      rotation: 0,
      swayDuration: 3.4,
      swayDelay: 0.6,
      petalColor: "#FFF5E1",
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

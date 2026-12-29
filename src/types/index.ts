export type Project = {
  name: string;
  desc: string;
  tech: string[];
  github?: string;
  figma?: string;
  apk?: string;
  pdf?: string;
  flowerColor: string;
  petalColor: string;
  centerColor: string;
  stemColor: string;
};

export type CaseStudy = {
  title: string;
  role: string;
  challenge: string;
  whatIDid: string[];
  outcome: string;
};

export type Highlight = {
  title: string;
  text: string;
  target?: string;
};

export type ButterflyConfig = {
  id: number;
  startX: number;
  startY: number;
  color1: string;
  color2: string;
  scale: number;
  duration: number;
  delay: number;
  driftX: number;
  driftY: number;
};

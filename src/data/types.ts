export type Status =
  | "In use"
  | "Live"
  | "Staging"
  | "Delivered"
  | "Working prototype"
  | "Hackathon build"
  | "Research"
  | "In development";

export interface LinkRef {
  label: string;
  href: string;
}

export interface Img {
  src: string; // path without extension, served as .webp with .jpg fallback
  alt: string;
  w: number;
  h: number;
  caption?: string;
}

export interface Stage {
  title: string;
  detail: string;
}

export interface CaseStudy {
  overview: string[];
  problem: string[];
  why: string[];
  role: string[];
  architecture: { intro: string; stages: Stage[]; note?: string };
  challenges: { title: string; body: string }[];
  implementation: string[];
  gallery?: Img[];
  outcome: string[];
  next: string[];
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  category: string;
  context: string;
  role: string;
  status: Status;
  year: string;
  stack: string[];
  links?: LinkRef[];
  image?: Img;
  study?: CaseStudy;
}

export interface IndexEntry {
  title: string;
  short: string; // one line for the bento tile
  featured?: boolean; // wide tile
  glyph?: string; // decorative type on wide tiles
  what: string;
  context: string;
  stack: string;
  year: string;
  status: Status;
  href?: string; // live site
  repo?: string; // source code
}

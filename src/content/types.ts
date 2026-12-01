import type { Locale } from "@/lib/i18n";

/** A value in every site language. Content files keep all three side by side so updates stay in one place. */
export type Localized<T = string> = Record<Locale, T>;

export type ImageAsset = {
  src: string;
  width: number;
  height: number;
  alt: Localized;
  /** Required whenever the image comes from a publication or third party. */
  credit?: Localized;
  /** Which side to keep when the image is cropped into a card; defaults to the top centre. */
  focus?: "left" | "center";
  /** "contain" shows the whole image (logos); default crops to fill. */
  fit?: "cover" | "contain";
};

export type ProjectStatus = "research" | "live" | "in-progress" | "competition";
export type ProjectCategory = "research" | "product" | "web";

export type Project = {
  slug: string;
  title: Localized;
  /** Summary used on the Work page and the case study header. */
  summary: Localized;
  /** Shorter summary for the home page cards (featured projects only). */
  short?: Localized;
  category: ProjectCategory;
  status: ProjectStatus;
  period: Localized;
  role: Localized;
  /** Teammates, shown in the case study side panel. */
  team?: Localized;
  advisor?: Localized;
  stack: string[];
  /** A shorter technology list for the home page cards; falls back to `stack`. */
  keyStack?: string[];
  /** Omitted when no real project image exists yet; never substitute another project's image. */
  cover?: ImageAsset;
  featured?: boolean;
  links?: { label: Localized; href: string }[];
};

export type ArchiveProject = {
  title: Localized;
  summary: Localized;
  stack: string[];
  role?: Localized;
  /** Team size, e.g. "20 kişi". */
  team?: Localized;
  /** A single named teammate. */
  teammate?: Localized;
  image?: ImageAsset;
  link?: { label: Localized; href: string };
};

export type Publication = {
  id: string;
  title: string;
  authors: string[];
  journal: string;
  details: string;
  date: Localized;
  doi: string;
  /** What the paper did and found, in Dilara's words. */
  summary: Localized;
};

export type ExperienceItem = {
  id: string;
  company: string;
  /** Official company logo; until a file is supplied the UI shows a monogram tile. */
  logo?: { src: string; width: number; height: number };
  role: Localized;
  period: Localized;
  location: Localized;
  /** Paragraphs in Dilara's own wording. */
  description: Localized<string[]>;
  /** Heading for the chip list: technologies and tools, or methods and work areas. */
  toolsKind?: "tech" | "methods";
  tools: string[];
};

// src/types/project.ts

export interface ProjectHighlight {
  /** Short headline figure, e.g. "0.90" or "7 models". */
  value: string;
  /** What the figure means, including its evaluation context. */
  label: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  /** Optional. Projects without a representative screenshot render a typographic panel instead. */
  image?: string;
  /** True when the image is a temporary conceptual illustration rather than a live deployment screenshot. */
  isConceptualImage?: boolean;
  /** Headline figure shown on the typographic panel when no image is available. */
  highlight?: ProjectHighlight;
  technologies: string[];
  /** Optional. Omit when there is no public repository. */
  githubUrl?: string;
  demoUrl?: string;
  problem: string;
  dataOverview: string;
  methodology: string[];
  results: string[];
}

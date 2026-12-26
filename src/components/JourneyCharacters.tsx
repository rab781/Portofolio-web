import Image from "next/image";
import type { ReactNode } from "react";

// The hero character at work in each role of the Experience path.
// The figures are illustrations in public/journey, drawn in the style of the hero artwork. The circle
// behind them and the small props around them are inline SVG, on the same 320 x 320 grid.
// Parts marked .journey-extra pop up a moment after the character (see globals.css).
// To swap a figure, replace its file and update width, height and its place on the grid.

const HAIR = "#20201F";
const WHITE = "#FFFFFF";

const line = {
  stroke: "var(--color-ink)",
  strokeWidth: 4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const GRID = 320;
const percent = (units: number) => `${(units / GRID) * 100}%`;

interface Figure {
  src: string;
  width: number;
  height: number;
  /** Left edge and width on the grid; the feet of every figure end below the circle */
  x: number;
  w: number;
  /** The left arm reaches out over the edge of the circle, down to the elbow */
  armOut?: boolean;
}

/** Coloured circle with the figure cut off by its lower edge; the head, hands and props stick out */
function Scene({ id, color, figure, children }: { id: string; color: string; figure: Figure; children: ReactNode }) {
  const svg = {
    viewBox: `0 0 ${GRID} ${GRID}`,
    className: "absolute inset-0 block h-full w-full overflow-visible",
    "aria-hidden": true,
    focusable: "false",
  } as const;
  // Where the circle starts to cut the figure off on the left
  const left = figure.armOut ? { x: 64, y: 268 } : { x: 32, y: 202 };
  return (
    <div className="relative aspect-square">
      <svg {...svg}>
        <clipPath id={id} clipPathUnits="objectBoundingBox">
          <path transform={`scale(${1 / GRID})`} d={`M-40-60h400v262h-72A130 130 0 0 1 ${left.x} ${left.y}H-40z`} />
        </clipPath>
        <circle cx="160" cy="180" r="130" fill={color} {...line} />
      </svg>
      <div className="absolute inset-0" style={{ clipPath: `url(#${id})` }}>
        <Image
          src={figure.src}
          width={figure.width}
          height={figure.height}
          alt=""
          sizes="(min-width: 1024px) 18rem, 13rem"
          className="absolute h-auto max-w-none"
          style={{ left: percent(figure.x), width: percent(figure.w), bottom: percent(8) }}
        />
      </div>
      <svg {...svg}>
        <path d={`M${left.x} ${left.y}A130 130 0 0 0 288 202`} fill="none" {...line} />
        {children}
      </svg>
    </div>
  );
}

/** Publication and documentation: looking up from the camera, a fresh print beside it */
function Photographer() {
  return (
    <Scene
      id="journey-photo"
      color="var(--color-sky)"
      figure={{ src: "/journey/photographer.webp", width: 600, height: 680, x: 32, w: 256 }}
    >
      <g className="journey-extra">
        <path d="M272 78l8 22 22 8-22 8-8 22-8-22-22-8 22-8z" fill="var(--color-sun)" {...line} />
      </g>
      <g className="journey-extra">
        <g transform="rotate(-10 36 96)">
          <rect x="2" y="58" width="66" height="76" rx="6" fill={WHITE} {...line} />
          <rect x="11" y="67" width="48" height="44" rx="3" fill="var(--color-lilac)" />
          <path d="M11 111l15-19 12 12 8-8 13 15z" fill="var(--color-leaf)" />
        </g>
      </g>
    </Scene>
  );
}

/** Student advocacy: listening, the notes of the request under one arm */
function Advocate() {
  return (
    <Scene
      id="journey-advocate"
      color="var(--color-lilac)"
      figure={{ src: "/journey/advocate.webp", width: 658, height: 680, x: 2, w: 280, armOut: true }}
    >
      <g className="journey-extra">
        <path d="M-2 56h64a12 12 0 0 1 12 12v26a12 12 0 0 1-12 12H38l-14 16v-16H-2a12 12 0 0 1-12-12V68a12 12 0 0 1 12-12z" fill="var(--color-sun)" {...line} />
        <path d="M4 74h52M4 89h34" fill="none" {...line} />
      </g>
      <g className="journey-extra">
        <path d="M254 36h58a12 12 0 0 1 12 12v28a12 12 0 0 1-12 12h-22l-16 16V88h-20a12 12 0 0 1-12-12V48a12 12 0 0 1 12-12z" fill={WHITE} {...line} />
        <path d="M283 74c-24-14-12-30 0-19 12-11 24 5 0 19z" fill="var(--color-tangerine)" {...line} />
      </g>
    </Scene>
  );
}

/** Practicum: teaching machine learning from the laptop, in a lab coat */
function LabLead() {
  return (
    <Scene
      id="journey-lab"
      color="var(--color-sun)"
      figure={{ src: "/journey/lab-lead.webp", width: 650, height: 680, x: 28, w: 277 }}
    >
      {/* A small neural network */}
      <g className="journey-extra">
        <path d="M8 66l36-22M8 66l36 24M8 104l36-60M8 104l36-14M44 44l34 26M44 90l34-20" fill="none" {...line} strokeWidth="3" />
        <g {...line}>
          <circle cx="8" cy="66" r="9" fill="var(--color-tangerine)" />
          <circle cx="8" cy="104" r="9" fill="var(--color-tangerine)" />
          <circle cx="44" cy="44" r="9" fill="var(--color-sky)" />
          <circle cx="44" cy="90" r="9" fill="var(--color-sky)" />
          <circle cx="78" cy="70" r="9" fill={WHITE} />
        </g>
      </g>
      <g className="journey-extra">
        <path d="M290 88V72M270 92l-8-14M310 92l8-14" fill="none" {...line} strokeWidth="5" />
      </g>
    </Scene>
  );
}

/** Strategic studies and action: speaking up through a megaphone */
function Speaker() {
  return (
    <Scene
      id="journey-speaker"
      color="var(--color-tangerine)"
      figure={{ src: "/journey/speaker.webp", width: 676, height: 680, x: 14, w: 288 }}
    >
      <g className="journey-extra">
        <path d="M2 74l-16-12M-4 102h-20M2 130l-16 10" fill="none" {...line} strokeWidth="6" />
      </g>
      <g className="journey-extra">
        <path d="M246 26h60a10 10 0 0 1 10 10v44a10 10 0 0 1-10 10h-60a10 10 0 0 1-10-10V36a10 10 0 0 1 10-10z" fill={WHITE} {...line} />
        <path d="M252 74V60M268 74V50M284 74V56M300 74V40" fill="none" {...line} stroke={HAIR} strokeWidth="7" />
      </g>
    </Scene>
  );
}

export const journeyCharacters = {
  photographer: Photographer,
  advocate: Advocate,
  labLead: LabLead,
  speaker: Speaker,
};

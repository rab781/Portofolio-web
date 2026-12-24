import type { ReactNode } from "react";

// The hero character (black wavy hair, black glasses) at work in each role of the Experience path.
// Plain inline SVG: no image to download, sharp at any size. All four share one head and one
// arm shape; what changes is the outfit, the expression and what the hands hold.
// Parts marked .journey-extra pop up a moment after the character (see globals.css).

const INK = "var(--color-ink)";
const SKIN = "#EB9C6C";
const HAIR = "#20201F";
const WHITE = "#FFFFFF";

const line = { stroke: INK, strokeWidth: 4, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** A sleeve or forearm: a thick line with an ink edge */
function Limb({ d, color, width = 30 }: { d: string; color: string; width?: number }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={INK} strokeWidth={width + 8} />
      <path d={d} stroke={color} strokeWidth={width} />
    </g>
  );
}

function Hand({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r="16" fill={SKIN} {...line} />;
}

function Head({ mouth, tilt = 0 }: { mouth: "smile" | "open" | "talk"; tilt?: number }) {
  return (
    <g transform={`rotate(${tilt} 160 150)`}>
      <path d="M142 140h36v34a18 14 0 0 1-36 0z" fill={SKIN} {...line} />
      <circle cx="107" cy="112" r="13" fill={SKIN} {...line} />
      <circle cx="213" cy="112" r="13" fill={SKIN} {...line} />
      <path d="M112 84c0-30 96-30 96 0v28c0 30-20 50-48 50s-48-20-48-50z" fill={SKIN} {...line} />
      {/* Hair: one wavy shape over the forehead, with a loose strand */}
      <path
        d="M108 104c-12-8-14-22-6-30-6-14 6-28 18-28 4-16 26-22 38-14 14-10 36-4 40 10 16 0 24 14 18 28 8 10 6 26-6 34-2-12-6-20-14-24-6 4-14 4-20 0-8 6-20 6-28 0-8 6-18 4-24 0-10 4-14 12-16 24z"
        fill={HAIR}
        {...line}
      />
      <path d="M158 32c0-8 6-14 14-14M136 50c4-6 10-8 16-7M178 50c6 0 10 3 13 8" fill="none" {...line} stroke={HAIR} />
      <path d="M134 52c5-5 11-7 17-6M178 49c6 1 10 4 13 9" fill="none" {...line} strokeWidth="3" stroke="#77736E" />
      <g fill="#F2785C" opacity="0.55">
        <ellipse cx="124" cy="132" rx="8" ry="5" />
        <ellipse cx="196" cy="132" rx="8" ry="5" />
      </g>
      {/* Glasses */}
      <g fill={WHITE} fillOpacity="0.35" stroke={HAIR} strokeWidth="6">
        <rect x="116" y="96" width="38" height="28" rx="9" />
        <rect x="166" y="96" width="38" height="28" rx="9" />
        <path d="M154 106q6-4 12 0" fill="none" />
      </g>
      {mouth === "talk" ? (
        <g fill={HAIR}>
          <circle cx="136" cy="110" r="4.5" />
          <circle cx="186" cy="110" r="4.5" />
        </g>
      ) : (
        <path d="M128 113q8-9 15 0M177 113q8-9 15 0" fill="none" {...line} />
      )}
      {mouth === "smile" && <path d="M145 139q15 12 30 0" fill="none" {...line} />}
      {mouth === "open" && (
        <>
          <path d="M142 134h36c0 26-36 26-36 0z" fill={HAIR} {...line} />
          <path d="M145 136h30v4h-30z" fill={WHITE} />
        </>
      )}
      {mouth === "talk" && <ellipse cx="162" cy="142" rx="8" ry="9" fill={HAIR} {...line} />}
    </g>
  );
}

/** Coloured circle with the character cut off by its lower edge; the head and props stick out */
function Scene({ id, color, body, children }: { id: string; color: string; body: ReactNode; children: ReactNode }) {
  return (
    <svg viewBox="0 0 320 320" className="block h-auto w-full overflow-visible" aria-hidden="true" focusable="false">
      <clipPath id={id}>
        <path d="M-20-40h360v220h-50a130 130 0 0 1-260 0h-50z" />
      </clipPath>
      <circle cx="160" cy="180" r="130" fill={color} {...line} />
      <g clipPath={`url(#${id})`}>{body}</g>
      <path d="M30 180a130 130 0 0 0 260 0" fill="none" {...line} />
      {children}
    </svg>
  );
}

function Torso({ color, children }: { color: string; children?: ReactNode }) {
  return (
    <>
      <path d="M72 330V226c0-34 22-50 52-54h72c30 4 52 20 52 54v104z" fill={color} {...line} />
      {children}
    </>
  );
}

/** Publication and documentation: taking a photo */
function Photographer() {
  return (
    <Scene
      id="journey-photo"
      color="var(--color-sky)"
      body={
        <>
          <Torso color="var(--color-tangerine)">
            <path d="M136 172q24 24 48 0" fill="none" {...line} />
          </Torso>
          <Head mouth="open" />
          <path d="M126 174l-10 54M194 174l10 54" fill="none" {...line} strokeWidth="6" />
          <Limb d="M86 214q-12 48 24 46" color="var(--color-tangerine)" />
          <Limb d="M234 214q12 48-24 46" color="var(--color-tangerine)" />
        </>
      }
    >
      <rect x="144" y="206" width="36" height="20" rx="6" fill={HAIR} {...line} />
      <rect x="104" y="220" width="112" height="74" rx="14" fill="#3B4642" {...line} />
      <path d="M104 238h112" fill="none" {...line} />
      <circle cx="160" cy="260" r="27" fill={WHITE} {...line} />
      <circle cx="160" cy="260" r="16" fill="var(--color-sky)" {...line} />
      <circle cx="154" cy="254" r="4" fill={WHITE} />
      <circle cx="202" cy="230" r="4" fill="var(--color-tangerine)" />
      <Hand x={104} y={264} />
      <Hand x={216} y={264} />
      <g className="journey-extra">
        <path d="M262 112l8 22 22 8-22 8-8 22-8-22-22-8 22-8z" fill="var(--color-sun)" {...line} />
      </g>
      <g className="journey-extra">
        <g transform="rotate(-10 48 120)">
          <rect x="16" y="84" width="62" height="70" rx="6" fill={WHITE} {...line} />
          <rect x="24" y="92" width="46" height="42" rx="3" fill="var(--color-lilac)" />
          <path d="M24 134l14-18 12 12 8-8 12 14z" fill="var(--color-leaf)" />
        </g>
      </g>
    </Scene>
  );
}

/** Student advocacy: listening on one side, a note of the request in hand */
function Advocate() {
  return (
    <Scene
      id="journey-advocate"
      color="var(--color-lilac)"
      body={
        <>
          <Torso color="var(--color-sky)">
            <path d="M136 172q24 24 48 0" fill="none" {...line} />
          </Torso>
          <Head mouth="smile" tilt={5} />
          <Limb d="M232 214q26 40 2 52" color="var(--color-sky)" />
        </>
      }
    >
      <Limb d="M88 214q-40 22-44-22" color="var(--color-sky)" />
      <Limb d="M45 182l-2-10" color={SKIN} width={20} />
      <Hand x={42} y={160} />
      <g transform="rotate(6 190 252)">
        <rect x="148" y="208" width="78" height="92" rx="8" fill="var(--color-tangerine)" {...line} />
        <rect x="157" y="220" width="60" height="72" rx="3" fill={WHITE} />
        <rect x="172" y="200" width="30" height="16" rx="5" fill={HAIR} {...line} />
        <path d="M164 238l5 5 8-9M164 258l5 5 8-9M186 240h22M186 260h22M166 278h42" fill="none" {...line} />
      </g>
      <Hand x={228} y={266} />
      <g className="journey-extra">
        <path d="M16 62h64a12 12 0 0 1 12 12v26a12 12 0 0 1-12 12H56l-14 16v-16H16a12 12 0 0 1-12-12V74a12 12 0 0 1 12-12z" fill="var(--color-sun)" {...line} />
        <path d="M22 80h52M22 95h34" fill="none" {...line} />
      </g>
      <g className="journey-extra">
        <path d="M244 36h58a12 12 0 0 1 12 12v28a12 12 0 0 1-12 12h-22l-16 16V88h-20a12 12 0 0 1-12-12V48a12 12 0 0 1 12-12z" fill={WHITE} {...line} />
        <path d="M273 74c-24-14-12-30 0-19 12-11 24 5 0 19z" fill="var(--color-tangerine)" {...line} />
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
      body={
        <>
          <Torso color={WHITE}>
            <path d="M134 170l26 62 26-62z" fill="var(--color-sky)" {...line} />
            <path d="M130 171l-12 26 18 6 24 60M190 171l12 26-18 6-24 60" fill="none" {...line} />
          </Torso>
          <Head mouth="open" tilt={-4} />
          <Limb d="M88 216q-26 44 6 62" color={WHITE} />
        </>
      }
    >
      <Limb d="M232 214q38 14 38-26" color={WHITE} />
      <Limb d="M270 178v-8" color={SKIN} width={20} />
      <path d="M270 156v-28" fill="none" stroke={INK} strokeWidth="18" strokeLinecap="round" />
      <path d="M270 156v-28" fill="none" stroke={SKIN} strokeWidth="10" strokeLinecap="round" />
      <Hand x={270} y={158} />
      <path d="M100 222h112a8 8 0 0 1 8 8v66H92v-66a8 8 0 0 1 8-8z" fill="#D9D3C5" {...line} />
      <path d="M76 296h160v6a8 8 0 0 1-8 8H84a8 8 0 0 1-8-8z" fill="#BDB6A6" {...line} />
      <path d="M142 246l-14 13 14 13M170 246l14 13-14 13M161 242l-10 34" fill="none" {...line} strokeWidth="5" />
      <Hand x={96} y={286} />
      {/* A small neural network */}
      <g className="journey-extra">
        <path d="M18 66l36-22M18 66l36 24M18 104l36-60M18 104l36-14M54 44l34 26M54 90l34-20" fill="none" {...line} strokeWidth="3" />
        <g {...line}>
          <circle cx="18" cy="66" r="9" fill="var(--color-tangerine)" />
          <circle cx="18" cy="104" r="9" fill="var(--color-tangerine)" />
          <circle cx="54" cy="44" r="9" fill="var(--color-sky)" />
          <circle cx="54" cy="90" r="9" fill="var(--color-sky)" />
          <circle cx="88" cy="70" r="9" fill={WHITE} />
        </g>
      </g>
      <g className="journey-extra">
        <path d="M270 104V88M250 108l-8-14M290 108l8-14" fill="none" {...line} strokeWidth="5" />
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
      body={
        <>
          <Torso color="#3A5BA0">
            <path d="M136 171l24 56 24-56z" fill={WHITE} {...line} />
            <path d="M160 188l-8 10 8 34 8-34z" fill="var(--color-sun)" {...line} strokeWidth="3" />
            <path d="M132 171l-10 28 18 4 20 50M188 171l10 28-18 4-20 50" fill="none" {...line} />
          </Torso>
          <Head mouth="talk" tilt={4} />
        </>
      }
    >
      {/* Megaphone, held up beside the face */}
      <g transform="rotate(-14 250 170)">
        <path d="M216 156h22v36h-22a8 8 0 0 1-8-8v-20a8 8 0 0 1 8-8z" fill={WHITE} {...line} />
        <path d="M238 156l54-26v88l-54-26z" fill="var(--color-sun)" {...line} />
        <ellipse cx="292" cy="174" rx="10" ry="44" fill={WHITE} {...line} />
        <path d="M222 192l6 30h14l-4-30z" fill={HAIR} {...line} />
      </g>
      <Limb d="M232 222q34 44 16 4" color="#3A5BA0" />
      <Hand x={242} y={212} />
      <Limb d="M88 216q-50 10-48-26" color="#3A5BA0" />
      <Limb d="M40 180v-8" color={SKIN} width={20} />
      <circle cx="40" cy="156" r="18" fill={SKIN} {...line} />
      <path d="M32 144v14M40 142v16M48 144v14" fill="none" {...line} strokeWidth="3" />
      <g className="journey-extra">
        <path d="M312 122l16-12M320 150h20M316 178l16 8" fill="none" {...line} strokeWidth="6" />
      </g>
      <g className="journey-extra">
        <path d="M24 26h60a10 10 0 0 1 10 10v44a10 10 0 0 1-10 10H24a10 10 0 0 1-10-10V36a10 10 0 0 1 10-10z" fill={WHITE} {...line} />
        <path d="M30 74V60M46 74V50M62 74V56M78 74V40" fill="none" {...line} strokeWidth="7" />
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

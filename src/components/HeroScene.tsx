import { motion, type MotionValue } from "framer-motion";

// The single hero character. It is a placeholder drawn in SVG: to use your own
// artwork, replace the contents of this component and keep its props optional.

const INK = "#1E2A26";
const PAPER = "#FFF6E8";
const SUN = "#FFD23F";
const SKIN = "#E9AC7C";
const SKIN_SHADE = "#D18E62";
const HOODIE = "#5BC0EB";
const HOODIE_SHADE = "#3AA3D3";

interface HeroSceneProps {
  /** Pupil offset in SVG units, driven by the pointer */
  lookX?: MotionValue<number>;
  lookY?: MotionValue<number>;
}

export default function HeroScene({ lookX, lookY }: HeroSceneProps) {
  return (
    <svg viewBox="0 0 400 340" className="w-full h-auto overflow-visible" aria-hidden="true" focusable="false">
      <ellipse cx="200" cy="318" rx="170" ry="16" fill={INK} opacity="0.2" />

      {/* Crossed legs */}
      <path d="M78 296C70 252 118 232 168 240L200 250L232 240C284 232 332 252 322 296C318 322 276 322 240 310L200 298L160 310C124 322 82 322 78 296Z" fill={INK} />
      <path d="M118 262C152 258 186 272 214 296M284 262C262 262 240 270 226 280" stroke="#33433D" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M86 288C58 278 38 296 48 310C60 326 104 320 120 306C112 298 100 292 86 288Z" fill={SUN} />
      <path d="M314 288C342 278 362 296 352 310C340 326 296 320 280 306C288 298 300 292 314 288Z" fill={SUN} />
      <path d="M52 312C70 320 96 317 114 308M348 312C330 320 304 317 286 308" stroke={PAPER} strokeWidth="5" strokeLinecap="round" fill="none" />

      <g className="anim-breathe">
        {/* Waving arm, behind the torso */}
        <g className="anim-wave">
          <path d="M252 178C292 182 318 158 322 120" stroke={HOODIE_SHADE} strokeWidth="34" strokeLinecap="round" fill="none" />
          <path d="M308 106C300 94 296 78 303 74C309 71 313 82 317 88C315 70 316 56 324 56C332 56 331 74 332 84C336 68 341 58 348 61C355 64 347 80 345 90C353 82 361 80 363 86C365 94 350 106 342 118C332 128 316 122 308 106Z" fill={SKIN} />
        </g>

        {/* Hoodie */}
        <path d="M132 268C122 214 134 160 178 148C192 144 214 144 226 150C268 164 278 214 268 268C228 286 172 286 132 268Z" fill={HOODIE} />
        <path d="M226 150C268 164 278 214 268 268C256 274 244 277 232 279C250 236 250 188 226 150Z" fill={HOODIE_SHADE} />
        <path d="M162 152C170 184 232 186 242 154L224 140H180Z" fill={HOODIE_SHADE} />
        <path d="M184 170C182 186 180 196 176 208M220 170C222 184 225 192 230 202" stroke={PAPER} strokeWidth="5" strokeLinecap="round" fill="none" />

        {/* Head, slightly tilted */}
        <g className="anim-nod">
          <g transform="rotate(-5 200 100)">
            <path d="M184 122h34v30c-8 12-26 12-34 0Z" fill={SKIN_SHADE} />
            <ellipse cx="146" cy="96" rx="11" ry="14" fill={SKIN} />
            <ellipse cx="254" cy="96" rx="11" ry="14" fill={SKIN_SHADE} />
            <path d="M150 82C150 42 172 28 201 28C232 28 252 46 251 86C250 122 230 144 201 144C172 144 150 120 150 82Z" fill={SKIN} />
            <path d="M146 88C132 50 150 18 188 20C196 4 232 6 240 22C266 26 270 60 254 90C252 72 246 60 236 52C214 70 178 74 160 60C152 66 149 76 146 88Z" fill={INK} />
            <path d="M174 34C186 26 200 24 212 27" stroke="#3E5049" strokeWidth="6" strokeLinecap="round" fill="none" />
            <path d="M164 74C170 70 180 69 187 72M215 72C222 69 232 70 238 74" stroke={INK} strokeWidth="5" strokeLinecap="round" fill="none" />
            <g fill={PAPER} stroke={INK} strokeWidth="4.5">
              <rect x="157" y="80" width="37" height="31" rx="14" />
              <rect x="208" y="80" width="37" height="31" rx="14" />
            </g>
            <path d="M194 92C199 88 203 88 208 92M157 92L148 90M245 92L253 90" stroke={INK} strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <motion.g style={{ x: lookX, y: lookY }}>
              <g className="anim-blink" fill={INK}>
                <circle cx="176" cy="96" r="5.5" />
                <circle cx="226" cy="96" r="5.5" />
              </g>
            </motion.g>
            <path d="M201 100C199 108 196 112 202 114" stroke={SKIN_SHADE} strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M184 123C190 136 213 136 220 122Z" fill={INK} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
            <path d="M188 125H216" stroke={PAPER} strokeWidth="3.5" strokeLinecap="round" />
            <g fill="#F0876B" opacity="0.55">
              <ellipse cx="163" cy="118" rx="9" ry="5" />
              <ellipse cx="239" cy="118" rx="9" ry="5" />
            </g>
          </g>
        </g>

        {/* Typing arm */}
        <path d="M150 180C120 200 110 240 138 258L164 262" stroke={HOODIE_SHADE} strokeWidth="32" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      {/* Laptop */}
      <path d="M170 214H292C298 214 302 219 301 225L291 282H160L162 223C162 218 165 214 170 214Z" fill={PAPER} />
      <circle cx="231" cy="248" r="13" fill="#C9B6F2" />
      <path d="M142 282H302C302 290 296 294 288 294H156C148 294 142 290 142 282Z" fill="#D9CDB8" />
      <ellipse className="anim-type" cx="162" cy="268" rx="15" ry="12" fill={SKIN} />
    </svg>
  );
}

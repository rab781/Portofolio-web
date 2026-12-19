import Image from "next/image";

// The single hero character: a flat illustration, so it moves as one piece.
// HeroClient leans it toward the mouse and globals.css (.anim-breathe) lets it breathe.
// To swap the artwork, replace public/hero-character.webp and update width and height.
export default function HeroScene() {
  return (
    <div className="relative">
      {/* Ground shadow, so the sitting figure does not float */}
      <div className="absolute inset-x-[3%] -bottom-1 h-[6%] rounded-[50%] bg-ink/20" />
      <Image
        src="/hero-character.webp"
        alt=""
        width={693}
        height={890}
        priority
        sizes="(hover: hover) and (pointer: fine) and (min-aspect-ratio: 1/1) 18vw, (min-width: 450px) 18rem, 64vw"
        className="anim-breathe relative h-auto w-full"
      />
    </div>
  );
}

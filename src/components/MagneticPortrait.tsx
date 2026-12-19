"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";

// Studio photos cut out onto one 4:5 canvas, with head size and position matched
const photos = [
    { src: "/portrait/laugh.webp", colour: "bg-lilac", label: "laughing" },
    { src: "/portrait/relaxed.webp", colour: "bg-sun", label: "relaxed" },
    { src: "/portrait/arms-crossed.webp", colour: "bg-sky", label: "arms crossed" },
];

const ROTATE_MS = 4000;

// The circle sits 3.3333% in from both sides and ends 1.6% above the bottom. The photos are cut to the
// same width and rounded along the circle's lower half, so only the head can rise out of it.
const POP_OUT_CLIP = "inset(0 3.3333% 1.6% round 0 0 46.6667% 46.6667% / 0 0 37.3333% 37.3333%)";

const FOCUS_RING = "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink";

export default function MagneticPortrait() {
    const ref = useRef<HTMLDivElement>(null);
    const tiltRef = useRef<HTMLDivElement>(null);
    const rectRef = useRef<{ width: number; height: number; left: number; top: number } | null>(null);
    const rafIdRef = useRef<number | null>(null);
    const hoveringRef = useRef(false);

    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);
    const [inView, setInView] = useState(false);
    const [reducedMotion, setReducedMotion] = useState(false);

    // Photos take turns only while they are on screen and nobody is busy with them
    const rotating = inView && !paused && !hovered && !focused && !reducedMotion;

    // The countdown starts again after every change, so a photo picked by hand gets its full time
    useEffect(() => {
        if (!rotating) return;
        const timer = window.setTimeout(() => setActive((current) => (current + 1) % photos.length), ROTATE_MS);
        return () => window.clearTimeout(timer);
    }, [rotating, active]);

    useEffect(() => {
        if (!ref.current || !window.IntersectionObserver) return;
        const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.5 });
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const query = window.matchMedia?.("(prefers-reduced-motion: reduce)");
        if (!query) return;
        const update = () => setReducedMotion(query.matches);
        update();
        query.addEventListener("change", update);
        return () => query.removeEventListener("change", update);
    }, []);

    // ⚡ Bolt: Use a ref to track whether a requestAnimationFrame is queued and store latest coords
    const ticking = useRef(false);
    const mousePos = useRef({ pageX: 0, pageY: 0 });

    // ⚡ Bolt: Invalidates cached rect on resize to ensure accuracy
    useEffect(() => {
        const handleResize = () => {
            rectRef.current = null;
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // The tilt itself is CSS (.portrait-tilt): this only hands it the pointer position
    const setTilt = (x: number, y: number) => {
        const tilt = tiltRef.current;
        if (!tilt) return;
        tilt.style.setProperty("--tilt-x", x.toFixed(3));
        tilt.style.setProperty("--tilt-y", y.toFixed(3));
    };

    const updateRect = () => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        rectRef.current = {
            width: rect.width,
            height: rect.height,
            left: rect.left + window.scrollX,
            top: rect.top + window.scrollY
        };
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!rectRef.current) {
            updateRect();
        }

        if (!rectRef.current) return;

        // ⚡ Bolt: Store latest coordinates synchronously without reallocating the ref object
        mousePos.current.pageX = e.pageX;
        mousePos.current.pageY = e.pageY;

        if (!ticking.current) {
            ticking.current = true;

            // ⚡ Bolt: Throttle high-frequency React events with requestAnimationFrame
            // Reduces main-thread blocking by batching updates to the next frame cycle
            // Evaluates the latest coordinates rather than stale ones from the start of the frame
            const id = window.requestAnimationFrame(() => {
                // Ensure rect wasn't cleared by resize during the frame delay
                if (!rectRef.current) {
                    ticking.current = false;
                    rafIdRef.current = null;
                    return;
                }

                // If we're no longer hovering, do not apply any tilt
                if (!hoveringRef.current) {
                    ticking.current = false;
                    rafIdRef.current = null;
                    return;
                }

                const width = rectRef.current.width;
                const height = rectRef.current.height;

                // Normalized coordinates (-0.5 to 0.5)
                // 0,0 is center
                const mouseX = mousePos.current.pageX - rectRef.current.left;
                const mouseY = mousePos.current.pageY - rectRef.current.top;

                const xPct = (mouseX / width) - 0.5;
                const yPct = (mouseY / height) - 0.5;

                setTilt(xPct, yPct);
                ticking.current = false;
                rafIdRef.current = null;
            });
            rafIdRef.current = id;
        }
    };

    const handleMouseEnter = () => {
        hoveringRef.current = true;
        updateRect();
    };

    const handleMouseLeave = () => {
        hoveringRef.current = false;
        if (rafIdRef.current !== null) {
            cancelAnimationFrame(rafIdRef.current);
            rafIdRef.current = null;
        }
        ticking.current = false;
        setTilt(0, 0);
    };

    const showNext = () => setActive((current) => (current + 1) % photos.length);

    // A click or tap must not leave focus behind, or the photos would stay paused after it
    const keepFocusElsewhere = (e: React.MouseEvent) => e.preventDefault();

    return (
        <div
            onPointerEnter={(e) => {
                if (e.pointerType !== "touch") setHovered(true);
            }}
            onPointerLeave={() => setHovered(false)}
            onFocus={() => setFocused(true)}
            onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
            }}
        >
            <div
                ref={ref}
                data-testid="portrait-stage"
                onMouseEnter={handleMouseEnter}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="relative w-full aspect-[4/5]"
                style={{ perspective: 1000 }}
            >
                {/* Colour circle and photos, tilting together toward the pointer */}
                {/* ⚡ Bolt: pointer-events-none ensures mouse events always target the parent, making offsetX reliable */}
                <div
                    ref={tiltRef}
                    style={{ transformStyle: "preserve-3d" }}
                    className="portrait-tilt relative w-full h-full pointer-events-none"
                >
                    <div
                        className={`absolute left-[3.3333%] top-[23.7333%] aspect-square w-[93.3333%] rounded-full transition-colors duration-500 ${photos[active].colour}`}
                    />
                    <div className="absolute inset-0" style={{ clipPath: POP_OUT_CLIP }}>
                        {photos.map((photo, index) => (
                            <Image
                                key={photo.src}
                                src={photo.src}
                                alt={index === active ? "Raihan Rabbani" : ""}
                                fill
                                sizes="(max-width: 1023px) 80vw, 24rem"
                                className={`origin-bottom object-contain transition duration-500 ease-out ${index === active ? "opacity-100" : "scale-95 opacity-0"}`}
                            />
                        ))}
                    </div>
                </div>
                <button
                    type="button"
                    aria-label="Show another photo"
                    onClick={showNext}
                    onMouseDown={keepFocusElsewhere}
                    className={`absolute inset-0 cursor-pointer rounded-[2rem] ${FOCUS_RING}`}
                />
            </div>

            <div className="mt-4 flex items-center justify-center">
                {photos.map((photo, index) => (
                    <button
                        key={photo.src}
                        type="button"
                        aria-label={`Show photo ${index + 1} of ${photos.length}: ${photo.label}`}
                        aria-current={index === active || undefined}
                        onClick={() => setActive(index)}
                        onMouseDown={keepFocusElsewhere}
                        className={`group grid h-8 min-w-8 place-items-center rounded-full px-1 ${FOCUS_RING}`}
                    >
                        <span
                            className={`h-3 rounded-full border-2 border-ink transition-all duration-300 ${index === active ? "w-7 bg-ink" : "w-3 group-hover:bg-ink/40"}`}
                        />
                    </button>
                ))}
                {/* With reduced motion nothing moves by itself, so there is nothing to pause */}
                {!reducedMotion && (
                    <button
                        type="button"
                        aria-label={paused ? "Play photo rotation" : "Pause photo rotation"}
                        onClick={() => setPaused((current) => !current)}
                        onMouseDown={keepFocusElsewhere}
                        className={`ml-3 grid h-8 w-8 place-items-center rounded-full border-2 border-ink transition-colors hover:bg-sun ${FOCUS_RING}`}
                    >
                        {paused ? <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />}
                    </button>
                )}
            </div>
        </div>
    );
}

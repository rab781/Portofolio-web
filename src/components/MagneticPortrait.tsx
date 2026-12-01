"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform , SpringOptions } from "framer-motion";

// ⚡ Bolt: Hoist static springConfig object outside the component body
// to prevent unnecessary object allocation on every render.
const SPRING_CONFIG: SpringOptions = { damping: 20, stiffness: 300, mass: 0.5 };

export default function MagneticPortrait() {
    const ref = useRef<HTMLDivElement>(null);
    const rectRef = useRef<{ width: number; height: number; left: number; top: number } | null>(null);
    const rafIdRef = useRef<number | null>(null);
    const hoveringRef = useRef(false);

    // Motion values for mouse position
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Spring physics for smooth tilt
    const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), SPRING_CONFIG);
    const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-7, 7]), SPRING_CONFIG);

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

                x.set(xPct);
                y.set(yPct);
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
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseEnter={handleMouseEnter}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative w-full aspect-[4/5] cursor-default"
            style={{ perspective: 1000 }}
        >
            {/* Arched colour panel that tilts toward the pointer */}
            {/* ⚡ Bolt: pointer-events-none ensures mouse events always target the parent, making offsetX reliable */}
            <motion.div
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                }}
                className="relative w-full h-full overflow-hidden rounded-t-full rounded-b-[2rem] bg-tangerine pointer-events-none"
            >
                <Image
                    src="/cartoon-pose.png"
                    alt="Raihan Rabbani"
                    fill
                    sizes="(max-width: 1023px) 80vw, 24rem"
                    className="origin-bottom scale-[1.18] object-contain object-bottom pointer-events-none"
                />
            </motion.div>
        </motion.div>
    );
}

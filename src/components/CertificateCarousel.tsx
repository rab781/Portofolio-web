'use client';

import Image from 'next/image';
import { useRef } from 'react';

interface CertificateItem {
    image: string;
    text: string;
    /** Language of the title when it differs from the page (e.g. "id"), so screen readers pronounce it right */
    lang?: string;
}

interface CertificateCarouselProps {
    items: CertificateItem[];
}

export default function CertificateCarousel({ items }: CertificateCarouselProps) {
    const carouselRef = useRef<HTMLDivElement>(null);

    // ⚡ Bolt: Replace useState with useRef for internal interaction state to avoid unnecessary React re-renders on drag
    const isDragging = useRef(false);
    const startX = useRef(0);
    const scrollLeft = useRef(0);

    // Refs for rAF throttling
    const frameId = useRef<number | null>(null);
    const lastPageX = useRef<number>(0);

    const handleMouseDown = (e: React.MouseEvent) => {
        isDragging.current = true;
        // ⚡ Bolt: Store initial pageX directly to avoid offsetLeft calculation in move handler
        startX.current = e.pageX;
        scrollLeft.current = carouselRef.current?.scrollLeft || 0;
    };

    const handleMouseUp = () => {
        isDragging.current = false;
        if (frameId.current !== null) {
            window.cancelAnimationFrame(frameId.current);
            frameId.current = null;
        }
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging.current) return;
        e.preventDefault();

        // ⚡ Bolt: Synchronously store event coordinate before rAF
        lastPageX.current = e.pageX;

        // ⚡ Bolt: Throttle DOM writes with requestAnimationFrame
        if (frameId.current === null) {
            frameId.current = window.requestAnimationFrame(() => {
                if (carouselRef.current) {
                    const walk = (lastPageX.current - startX.current) * 2;
                    carouselRef.current.scrollLeft = scrollLeft.current - walk;
                }
                frameId.current = null;
            });
        }
    };

    const handleTouchStart = (e: React.TouchEvent) => {
        isDragging.current = true;
        // ⚡ Bolt: Store initial pageX directly to avoid offsetLeft calculation in move handler
        startX.current = e.touches[0].pageX;
        scrollLeft.current = carouselRef.current?.scrollLeft || 0;
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (!isDragging.current) return;

        // ⚡ Bolt: Synchronously store event coordinate before rAF
        lastPageX.current = e.touches[0].pageX;

        // ⚡ Bolt: Throttle DOM writes with requestAnimationFrame
        if (frameId.current === null) {
            frameId.current = window.requestAnimationFrame(() => {
                if (carouselRef.current) {
                    const walk = (lastPageX.current - startX.current) * 2;
                    carouselRef.current.scrollLeft = scrollLeft.current - walk;
                }
                frameId.current = null;
            });
        }
    };

    return (
        <div className="relative">
            {/* Fade hinting that the row continues; matches the section colour */}
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-sky to-transparent z-10 pointer-events-none" />

            {/* Carousel */}
            <div
                ref={carouselRef}
                className="flex gap-6 overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing px-1 py-4 scroll-smooth focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink rounded-3xl"
                role="region"
                aria-label="Certificates Carousel"
                aria-roledescription="carousel"
                tabIndex={0}
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onMouseMove={handleMouseMove}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleMouseUp}
                onTouchMove={handleTouchMove}
            >
                {items.map((item, index) => (
                    <div
                        key={index}
                        className="flex-shrink-0"
                        role="group"
                        aria-roledescription="slide"
                        aria-label={`Certificate ${index + 1} of ${items.length}`}
                    >
                        <div className="relative w-[17rem] sm:w-[20rem] md:w-[25rem] aspect-[4/3] rounded-3xl overflow-hidden bg-white transition-transform duration-500 ease-pop hover:-translate-y-1.5 hover:-rotate-1">
                            <Image
                                src={item.image}
                                alt={item.text}
                                lang={item.lang}
                                fill
                                className="object-cover pointer-events-none"
                                sizes="(max-width: 768px) 320px, 400px"
                                loading="lazy"
                            />
                        </div>
                        {/* Title */}
                        <p lang={item.lang} className="mt-4 text-lg font-bold max-w-[17rem] sm:max-w-[20rem] md:max-w-[25rem]">
                            {item.text}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

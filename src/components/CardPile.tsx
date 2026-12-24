'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

interface CardPileProps {
  /** How many cards there are, so each card knows how many will land on top of it */
  count: number;
  className?: string;
  /** One `<li style={{ "--i": index }}>` per card, with a single child that holds all its content */
  children: ReactNode;
}

/**
 * A list whose cards pile up while the visitor scrolls. The motion itself is CSS (.card-pile in
 * globals.css); CSS cannot know how tall the cards are, so this measures the tallest one and
 * shares it as --card-h. Until then, and without script, it is a plain list.
 */
export default function CardPile({ count, className = "", children }: CardPileProps) {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    // Measure the content, not the card itself: the card's own height follows --card-h
    const contents = Array.from(list.children, (card) => card.firstElementChild as HTMLElement);
    const resizeObserver = new ResizeObserver(() => {
      const tallest = Math.max(...contents.map((content) => content.offsetHeight));
      list.style.setProperty("--card-h", `${tallest}px`);
    });
    contents.forEach((content) => resizeObserver.observe(content));

    return () => resizeObserver.disconnect();
  }, []);

  return (
    <ul ref={listRef} className={`card-pile ${className}`} style={{ "--n": count } as CSSProperties}>
      {children}
    </ul>
  );
}

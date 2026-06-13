"use client";

import { useEffect, useMemo, useState } from "react";

const HEARTS = ["❤️", "💕", "💖", "🤍", "💗"];

interface Heart {
  id: number;
  left: number;
  size: number;
  delay: number;
  duration: number;
  emoji: string;
}
function generateHearts(count: number): Heart[] {
  return Array.from({ length: count }).map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    size: Math.random() * 20 + 10,
    delay: Math.random() * 5,
    duration: Math.random() * 10 + 10,
    emoji: HEARTS[Math.floor(Math.random() * HEARTS.length)],
  }));
}
export default function FloatingHearts({ count = 14 }: { count?: number }) {
  const hearts = useMemo(() => generateHearts(count), [count]);
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="absolute animate-float-heart"
          style={{
            left: `${h.left}%`,
            fontSize: `${h.size}px`,
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.duration}s`,
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  );
}

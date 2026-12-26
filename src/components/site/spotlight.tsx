"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Grid whose cards rise in one by one and share a light that follows the cursor.
export function Spotlight({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { threshold: 0.15 },
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-seen={seen}
      className={`spot-grid ${className}`}
      onPointerMove={(e) => {
        for (const card of ref.current!.querySelectorAll<HTMLElement>(".spot")) {
          const box = card.getBoundingClientRect();
          card.style.setProperty("--x", `${e.clientX - box.left}px`);
          card.style.setProperty("--y", `${e.clientY - box.top}px`);
        }
      }}
    >
      {children}
    </div>
  );
}

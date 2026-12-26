"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const REACH = 80; // the light starts to show this far from a card

// Grid whose cards rise in one by one and are lit by a light that trails the
// cursor, wakes up as it gets close and flares when pressed.
export function Spotlight({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const grid = ref.current!;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { threshold: 0.15 },
    );
    observer.observe(grid);

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = [...grid.querySelectorAll<HTMLElement>(".spot")].map((el) => ({
      el,
      x: 0,
      y: 0,
      on: 0,
      flare: 0,
    }));
    const pointer = { x: -1e4, y: -1e4, down: false };
    let frame = 0;
    let last = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000) || 0.016;
      last = now;
      const follow = still ? 1 : 1 - Math.exp(-dt / 0.08);
      let moving = false;
      for (const card of cards) {
        const box = card.el.getBoundingClientRect();
        const x = pointer.x - box.left;
        const y = pointer.y - box.top;
        const away = Math.hypot(Math.max(0, -x, x - box.width), Math.max(0, -y, y - box.height));
        const target = away === 0 ? 1 : Math.max(0, 1 - away / REACH) ** 2;
        const flare = pointer.down && away === 0 ? 1 : 0;
        if (card.on < 0.02) {
          card.x = x;
          card.y = y;
        }
        card.x += (x - card.x) * follow;
        card.y += (y - card.y) * follow;
        card.on += (target - card.on) * (1 - Math.exp(-dt / (target > card.on ? 0.1 : 0.32)));
        card.flare += (flare - card.flare) * (1 - Math.exp(-dt / (flare ? 0.05 : 0.28)));
        card.el.style.setProperty("--x", `${card.x}px`);
        card.el.style.setProperty("--y", `${card.y}px`);
        card.el.style.setProperty("--on", card.on.toFixed(3));
        card.el.style.setProperty("--flare", card.flare.toFixed(3));
        if (Math.abs(target - card.on) > 0.002 || Math.abs(flare - card.flare) > 0.002 || (target > 0 && Math.hypot(x - card.x, y - card.y) > 0.5))
          moving = true;
      }
      frame = moving ? requestAnimationFrame(tick) : 0;
    };

    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      wake();
    };
    const down = (e: PointerEvent) => {
      pointer.down = true;
      move(e);
    };
    const up = (e: PointerEvent) => {
      pointer.down = false;
      if (e.pointerType !== "mouse") pointer.x = pointer.y = -1e4;
      wake();
    };
    const leave = (e: PointerEvent) => {
      if (e.relatedTarget) return;
      pointer.x = pointer.y = -1e4;
      wake();
    };

    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerdown", down, { passive: true });
    addEventListener("pointerup", up, { passive: true });
    addEventListener("pointercancel", up, { passive: true });
    addEventListener("scroll", wake, { passive: true });
    document.addEventListener("pointerout", leave);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", down);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", up);
      removeEventListener("scroll", wake);
      document.removeEventListener("pointerout", leave);
    };
  }, []);

  return (
    <div ref={ref} data-seen={seen} className={`spot-grid ${className}`}>
      {children}
    </div>
  );
}

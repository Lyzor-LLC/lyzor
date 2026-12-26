"use client";

import { useEffect, useRef, type ReactNode } from "react";

// A light that travels around the border, chases the cursor and flares on press.
export function StarButton({ href, children }: { href: string; children: ReactNode }) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pointer: [number, number] | null = null;
    let x = 0,
      y = 0,
      frame = 0,
      visible = false;

    const tick = (now: number) => {
      const box = el.getBoundingClientRect();
      const w = box.width,
        h = box.height;
      let tx: number, ty: number;
      if (pointer) {
        tx = pointer[0] - box.left;
        ty = pointer[1] - box.top;
      } else {
        // walk the perimeter once every five seconds
        let d = ((still ? 0.2 : now / 5000) % 1) * 2 * (w + h);
        if (d < w) [tx, ty] = [d, 0];
        else if ((d -= w) < h) [tx, ty] = [w, d];
        else if ((d -= h) < w) [tx, ty] = [w - d, h];
        else [tx, ty] = [0, h - (d - w)];
      }
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      el.style.setProperty("--x", `${x}px`);
      el.style.setProperty("--y", `${y}px`);
      if (visible && !still) frame = requestAnimationFrame(tick);
    };

    const move = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      const dx = Math.max(box.left - e.clientX, 0, e.clientX - box.right);
      const dy = Math.max(box.top - e.clientY, 0, e.clientY - box.bottom);
      pointer = Math.hypot(dx, dy) < 90 ? [e.clientX, e.clientY] : null;
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(tick);
    });
    observer.observe(el);
    addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <a ref={ref} href={href} target="_blank" rel="noreferrer" className="star mt-9">
      <span className="star-glow" aria-hidden />
      <span className="star-body">{children}</span>
    </a>
  );
}

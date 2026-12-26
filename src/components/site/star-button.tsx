"use client";

import { useEffect, useRef, type ReactNode } from "react";

const PAD = 48; // room around the button for the glow and the click pulse
const LAP = 5; // seconds per turn
const TAIL = 0.3; // trail length, as a part of the border

// Comet circling the border. Hovering adds a fast lap, pressing sends a pulse.
export function StarButton({ href, children }: { href: string; children: ReactNode }) {
  const link = useRef<HTMLAnchorElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = link.current!;
    const layer = canvas.current!;
    const context = layer.getContext("2d");
    if (!context || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let width = 0,
      height = 0,
      position = 0,
      boost = 0,
      pulse = -1,
      frame = 0,
      last = 0;

    // point at a given distance along the pill outline
    const point = (d: number): [number, number] => {
      const r = height / 2;
      const straight = width - height;
      const arc = Math.PI * r;
      let s = ((d % (2 * straight + 2 * arc)) + 2 * straight + 2 * arc) % (2 * straight + 2 * arc);
      if (s < straight) return [PAD + r + s, PAD];
      s -= straight;
      if (s < arc) return [PAD + width - r + Math.sin(s / r) * r, PAD + r - Math.cos(s / r) * r];
      s -= arc;
      if (s < straight) return [PAD + width - r - s, PAD + height];
      s -= straight;
      return [PAD + r - Math.sin(s / r) * r, PAD + r + Math.cos(s / r) * r];
    };

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000) || 0.016;
      last = now;
      const around = 2 * (width - height) + Math.PI * height;
      position += (around / LAP) * dt + boost * dt * 2.2;
      boost *= Math.exp(-dt * 2.2);

      context.clearRect(0, 0, layer.clientWidth, layer.clientHeight);
      context.lineCap = "round";
      const steps = 48;
      for (let i = steps; i > 0; i--) {
        const from = position - (around * TAIL * i) / steps;
        const to = position - (around * TAIL * (i - 1)) / steps;
        const strength = (1 - i / steps) ** 2;
        context.strokeStyle = `rgba(53, 224, 192, ${strength})`;
        context.lineWidth = 0.5 + strength * 1.5;
        context.beginPath();
        context.moveTo(...point(from));
        context.lineTo(...point(to));
        context.stroke();
      }
      const [x, y] = point(position);
      const glow = context.createRadialGradient(x, y, 0, x, y, 14);
      glow.addColorStop(0, "rgba(220, 255, 247, 0.9)");
      glow.addColorStop(0.25, "rgba(0, 192, 130, 0.5)");
      glow.addColorStop(1, "rgba(0, 165, 205, 0)");
      context.fillStyle = glow;
      context.fillRect(x - 14, y - 14, 28, 28);

      if (pulse >= 0) {
        pulse += dt * 1.8;
        const grow = pulse * 24;
        context.strokeStyle = `rgba(53, 224, 192, ${Math.max(0, 1 - pulse) * 0.7})`;
        context.lineWidth = 1.5;
        context.beginPath();
        context.roundRect(PAD - grow, PAD - grow, width + grow * 2, height + grow * 2, height / 2 + grow);
        context.stroke();
        if (pulse >= 1) pulse = -1;
      }
      frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const ratio = Math.min(devicePixelRatio, 2);
      width = el.offsetWidth;
      height = el.offsetHeight;
      layer.width = (width + PAD * 2) * ratio;
      layer.height = (height + PAD * 2) * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const enter = () => (boost = 2 * (width - height) + Math.PI * height);
    const press = () => (pulse = 0);
    const size = new ResizeObserver(resize);
    size.observe(el);
    const view = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = performance.now();
      if (entry.isIntersecting) frame = requestAnimationFrame(draw);
    });
    view.observe(el);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerdown", press);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      view.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerdown", press);
    };
  }, []);

  return (
    <a ref={link} href={href} target="_blank" rel="noreferrer" className="star mt-9">
      <span className="star-body">{children}</span>
      <canvas ref={canvas} aria-hidden className="star-layer" />
    </a>
  );
}

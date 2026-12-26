"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const items = [
  ["Products", "work"],
  ["Process", "how"],
  ["Services", "services"],
  ["Contact", "write"],
];

export function Nav() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const links = useRef<Record<string, HTMLAnchorElement | null>>({});
  const header = useRef<HTMLElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const spring = useRef({ a: 0, b: 0, va: 0, vb: 0, shown: false });

  useEffect(() => {
    const update = () => {
      let current = "";
      for (const [, id] of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= innerHeight * 0.4) current = id;
      }
      // the last section may be too short to reach the line
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = "write";
      setActive(current);
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const outside = (e: PointerEvent) => !header.current?.contains(e.target as Node) && setOpen(false);
    addEventListener("keydown", close);
    addEventListener("pointerdown", outside);
    return () => {
      removeEventListener("keydown", close);
      removeEventListener("pointerdown", outside);
    };
  }, [open]);

  // Both ends of the dot are springs; the leading one is stiffer, so it stretches.
  useEffect(() => {
    const el = links.current[active];
    const mark = dot.current!;
    const s = spring.current;
    if (!el) {
      mark.style.opacity = "0";
      s.shown = false;
      return;
    }
    const to = el.offsetLeft + el.offsetWidth / 2;
    mark.style.opacity = "1";
    if (!s.shown) Object.assign(s, { a: to, b: to, va: 0, vb: 0, shown: true });
    const right = to > (s.a + s.b) / 2;
    const [ka, kb] = right ? [190, 520] : [520, 190];
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      s.va += (-ka * (s.a - to) - 1.5 * Math.sqrt(ka) * s.va) * dt;
      s.vb += (-kb * (s.b - to) - 1.5 * Math.sqrt(kb) * s.vb) * dt;
      s.a += s.va * dt;
      s.b += s.vb * dt;
      const width = 4 + Math.abs(s.b - s.a);
      mark.style.width = `${width}px`;
      mark.style.transform = `translateX(${(s.a + s.b) / 2 - width / 2 + 2}px)`;
      if (Math.abs(s.a - to) + Math.abs(s.b - to) + Math.abs(s.va) + Math.abs(s.vb) > 0.5) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active]);

  const spin = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const image = e.currentTarget.querySelector("img");
    if (!image || e.pointerType === "touch" || image.getAnimations().length) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    image.animate([{ rotate: "0deg" }, { rotate: "360deg" }], { duration: 900, easing: "cubic-bezier(0.65, 0, 0.25, 1)" });
  };

  return (
    <header ref={header} className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <nav aria-label="Primary" className="page flex items-center justify-between pt-4 md:pt-5">
        <a href="#top" aria-label="lyzor home" onPointerEnter={spin} className="nav-logo glass pointer-events-auto grid h-9 w-9 place-items-center rounded-full">
          <Image src="/logo.svg" alt="" width={24} height={24} />
        </a>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="burger glass pointer-events-auto"
        >
          <span />
          <span />
        </button>
        <div className="nav-pill glass pointer-events-auto relative hidden h-9 rounded-full p-[3px] sm:block">
          <ul className="flex h-full gap-0.5">
            {items.map(([label, id]) => (
              <li key={id} className="flex">
                <a
                  ref={(el) => {
                    links.current[id] = el;
                  }}
                  href={`#${id}`}
                  data-active={active === id}
                  className="roll rounded-full px-2 text-[13px] sm:px-3"
                >
                  <span className="roll-fill" />
                  <span className="roll-label">{label}</span>
                  <span className="roll-copy" aria-hidden>
                    {label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <span ref={dot} aria-hidden className="nav-dot" />
        </div>
      </nav>
      {open && (
        <div className="page pt-2 sm:hidden">
          <ul className="menu glass pointer-events-auto ml-auto w-56 rounded-2xl p-1.5">
            {items.map(([label, id], i) => (
              <li key={id} style={{ animationDelay: `${i * 50}ms` }}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className={`block rounded-xl px-4 py-3 ${active === id ? "bg-white/10" : "text-soft"}`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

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
  const [dot, setDot] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const links = useRef<Record<string, HTMLAnchorElement | null>>({});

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
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, [open]);

  useEffect(() => {
    const el = links.current[active];
    setDot(el ? el.offsetLeft + el.offsetWidth / 2 : null);
  }, [active]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <nav aria-label="Primary" className="page flex items-center justify-between pt-4 md:pt-5">
        <a href="#top" aria-label="lyzor home" className="glass pointer-events-auto grid h-9 w-9 place-items-center rounded-full">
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
        <div className="glass pointer-events-auto relative hidden h-9 rounded-full p-[3px] sm:block">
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
          <span
            aria-hidden
            className="nav-dot"
            style={{ transform: `translateX(${dot ?? 0}px)`, opacity: dot === null ? 0 : 1 }}
          />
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

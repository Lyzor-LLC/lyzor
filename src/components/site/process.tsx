"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    title: "Design & Build",
    text: "We start with the problem. The people who will write the code decide what to build and why.",
    points: ["Find what servers are missing", "Prototype the core fast", "Keep commands simple", "Ship when it works"],
  },
  {
    title: "Ship & Scale",
    text: "We release early, watch how it is used and grow it as more communities join.",
    points: ["Slash and prefix commands", "Sharded from the gateway", "Public status page", "Updates without fuss"],
  },
  {
    title: "Operate & Support",
    text: "The same team that builds a product keeps it running and answers when something breaks.",
    points: ["Watch uptime and latency", "Fix what gets reported", "Write the documentation", "Support on Discord"],
  },
];

const DWELL = 6000;

export function Process() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState({ x: 0, y: 0, w: 0, h: 0 });
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const measure = () => {
      const el = buttons.current[index];
      if (el) setFrame({ x: el.offsetLeft - 12, y: el.offsetTop - 12, w: el.offsetWidth + 24, h: el.offsetHeight + 24 });
    };
    measure();
    document.fonts.ready.then(measure);
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, [index]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(root.current!);
    return () => observer.disconnect();
  }, []);

  const step = steps[index];
  const corners = [
    [frame.x, frame.y, "border-t border-l"],
    [frame.x + frame.w - 10, frame.y, "border-t border-r"],
    [frame.x, frame.y + frame.h - 10, "border-b border-l"],
    [frame.x + frame.w - 10, frame.y + frame.h - 10, "border-b border-r"],
  ] as const;

  return (
    <div
      ref={root}
      className="mt-12 md:mt-16"
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div role="group" aria-label="Steps" className="relative flex flex-wrap gap-x-9 gap-y-7 px-3 py-3 text-[clamp(1.375rem,3vw,2.25rem)]">
        {steps.map((s, i) => (
          <button
            key={s.title}
            ref={(el) => {
              buttons.current[i] = el;
            }}
            type="button"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className="cursor-pointer font-medium leading-none tracking-[-0.03em] transition-[filter,opacity] duration-500"
            style={{ filter: i === index ? "none" : "blur(2.5px)", opacity: i === index ? 1 : 0.4 }}
          >
            {s.title}
          </button>
        ))}
        {corners.map(([x, y, sides]) => (
          <span
            key={sides}
            aria-hidden
            className={`corner ${sides}`}
            style={{ transform: `translate(${x}px, ${y}px)` }}
          />
        ))}
      </div>

      <div className="mt-9 h-px bg-line" aria-hidden>
        <div
          key={index}
          className="dwell h-px bg-[#00c082]"
          style={{ animationDuration: `${DWELL}ms`, animationPlayState: paused || !inView ? "paused" : "running" }}
          onAnimationEnd={() => setIndex((index + 1) % steps.length)}
        />
      </div>

      <div key={step.title} className="rise grid gap-x-16 gap-y-8 pt-9 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div>
          <p className="label">
            Step {index + 1} of {steps.length}
          </p>
          <p className="mt-4 max-w-[30rem] text-[clamp(1.125rem,1.7vw,1.375rem)] leading-[1.4] tracking-[-0.01em]">
            {step.text}
          </p>
        </div>
        <ul className="grid content-start gap-x-10 sm:grid-cols-2">
          {step.points.map((point) => (
            <li key={point} className="border-t border-line py-3.5 text-soft">
              {point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

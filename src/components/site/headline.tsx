"use client";

import { useEffect, useState } from "react";
import { Counter } from "@/components/site/counter";
import type { Live } from "@/lib/lowest";

function Words({ text, delay }: { text: string; delay: number }) {
  return text.split(" ").map((word, i) => (
    <span key={i}>
      {" "}
      <span className="word" style={{ animationDelay: `${delay + i * 70}ms` }}>
        {word}
      </span>
    </span>
  ));
}

// Hero title: words flip in, numbers roll and stay up to date.
export function Headline({ initial }: { initial: Live | null }) {
  const [live, setLive] = useState(initial);

  useEffect(() => {
    const id = setInterval(async () => {
      if (document.hidden) return;
      try {
        const next = await fetch("/live").then((res) => res.json());
        if (next) setLive(next);
      } catch {
        // keep the last numbers
      }
    }, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <h1 className="text-[clamp(2.1rem,5.6vw,5.75rem)] font-medium leading-[1.02] tracking-[-0.04em] text-[#b4c2cb]">
      {live ? (
        <>
          <span className="block">
            <span className="swipe">
              <Counter value={live.servers} />
            </span>
            <Words text="communities." delay={140} />
          </span>
          <span className="block">
            <span className="swipe [--swipe-delay:280ms]">
              <Counter value={live.users} />
            </span>
            <Words text="people." delay={280} />
          </span>
        </>
      ) : (
        <>
          <span className="block">
            <Words text="Bots and apps," delay={0} />
          </span>
          <span className="block">
            <Words text="built to run." delay={200} />
          </span>
        </>
      )}
    </h1>
  );
}

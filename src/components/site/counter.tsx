"use client";

import { useEffect, useState } from "react";

// Odometer style number: every digit rolls into place.
export function Counter({ value }: { value: number }) {
  const [run, setRun] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setRun(true), 250);
    return () => clearTimeout(id);
  }, []);

  const chars = value.toLocaleString("en-US").split("");

  return (
    <span className="inline-flex tabular-nums">
      <span className="sr-only">{value.toLocaleString("en-US")}</span>
      {chars.map((char, i) =>
        /\d/.test(char) ? (
          <span
            key={chars.length - i}
            aria-hidden
            className={run ? "digit digit-blur" : "digit"}
            style={{ animationDelay: `${i * 90}ms` }}
          >
            <span
              className="digit-strip"
              style={{
                transform: `translateY(-${run ? 10 + Number(char) : 0}em)`,
                transitionDelay: `${i * 90}ms`,
              }}
            >
              {Array.from({ length: 20 }, (_, n) => (
                <span key={n}>{n % 10}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={chars.length - i} aria-hidden className="leading-none">
            {char}
          </span>
        ),
      )}
    </span>
  );
}

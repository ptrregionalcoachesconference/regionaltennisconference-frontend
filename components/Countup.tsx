"use client";
import React, { useEffect, useRef, useState } from "react";

// Counts a stat up from 0 when it scrolls into view. Handles values like
// "120+", "85" or "1,200". Anything without a number is shown as is.
export default function CountUp({
  value,
  duration = 1200,
}: {
  value: string;
  duration?: number;
}) {
  const match = value.match(/^(\D*)(\d[\d,]*)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !match) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = parseInt(match[2].replace(/,/g, ""), 10);
    let frame = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setCurrent(Math.round(target * eased));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration]);

  if (!match) return <span>{value}</span>;
  return (
    <span ref={ref}>
      {current === null
        ? value
        : `${match[1]}${current.toLocaleString()}${match[3]}`}
    </span>
  );
}
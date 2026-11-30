
"use client";

import { useEffect, useRef } from "react";

export default function ScrubText({ children }) {
  const textRef = useRef(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    let raf = null;

    const update = () => {
      if (raf !== null) return;

      raf = requestAnimationFrame(() => {
        raf = null;

        const rect = el.getBoundingClientRect();
        const start = window.innerHeight * 0.85;
        const end = window.innerHeight * 0.25;

        const progress = Math.min(
          Math.max((start - rect.top) / (start - end), 0),
          1
        );

        el.style.setProperty(
          "--p",
          `${(progress * 100).toFixed(1)}%`
        );
      });
    };

    update();

    window.addEventListener("scroll", update, {
      passive: true,
    });

    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);

      if (raf !== null) {
        cancelAnimationFrame(raf);
      }
    };
  }, []);

  return (
    <span ref={textRef} className="scrub">
      {children}
    </span>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

export default function Reveal({
  as: Tag = "div",
  className = "",
  children,
  ...props
}) {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let observer;
    let frame1;
    let frame2;

    setReady(true);

    // Give the browser time to apply the hidden animation state.
    frame1 = requestAnimationFrame(() => {
      frame2 = requestAnimationFrame(() => {
        if (!("IntersectionObserver" in window)) {
          setVisible(true);
          return;
        }

        observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setVisible(true);
              observer.disconnect();
            }
          },
          {
            threshold: 0.1,
            rootMargin: "0px 0px -40px 0px",
          }
        );

        observer.observe(element);
      });
    });

    return () => {
      cancelAnimationFrame(frame1);
      cancelAnimationFrame(frame2);
      observer?.disconnect();
    };
  }, []);

  const classes = [
    className,
    ready ? "reveal-ready" : "",
    visible ? "in" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag ref={ref} className={classes} {...props}>
      {children}
    </Tag>
  );
}
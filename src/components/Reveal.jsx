"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Smooth GPU-composited scroll reveal wrapper triggered when an element
 * enters the viewport (with zero pre-delay flash).
 */
export function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            // Double-RAF guarantees initial hidden state is painted before transition starts
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                setVisible(true);
              });
            });
            observer.unobserve(node);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal-base ${visible ? "reveal-visible" : "reveal-hidden"} ${className}`}
    >
      {children}
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Drives a pinned, read-one-at-a-time section.
 *
 * Attach `trackRef` to a block `count` viewports tall with a viewport-height
 * sticky panel inside it. `active` is the index of the step whose share of the
 * track the scroll has reached, updated inside an animation frame; `jump`
 * scrolls to the middle of a step's share. Reduced motion is the component's
 * business: the hook only measures.
 */
export function useScrollSteps(count: number) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const rect = track.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      const progress = scrollable > 0 ? -rect.top / scrollable : 0;
      setActive(Math.min(count - 1, Math.max(0, Math.floor(progress * count))));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [count]);

  const jump = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const scrollable = rect.height - window.innerHeight;
    window.scrollTo({ top: window.scrollY + rect.top + ((i + 0.5) / count) * scrollable });
  };

  return { trackRef, active, jump };
}

"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Rises 16px and fades in the first time it scrolls into view, the way the
 * hero slate settles. The server HTML is fully visible: nothing is hidden
 * until the script runs, anything already on screen at that moment stays put,
 * and reduced motion never hides anything.
 */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"static" | "hidden" | "shown">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setState("hidden");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setState("shown");
        io.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const style: CSSProperties | undefined = delay && state === "shown" ? { transitionDelay: `${delay}ms` } : undefined;
  return (
    <div
      ref={ref}
      style={style}
      className={cn(
        state === "hidden" && "translate-y-4 opacity-0",
        state === "shown" && "translate-y-0 opacity-100 transition-[opacity,transform] duration-(--duration-entrance) ease-(--ease-out-expo)",
        className,
      )}
    >
      {children}
    </div>
  );
}

"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  desktopSrc: string;
  mobileSrc?: string;
  poster: StaticImageData;
  mobilePoster?: StaticImageData;
  posterAlt: string;
  /** Where the pause control sits. Rendered inside the component's relative box. */
  controlClassName?: string;
  /** Extra content layered over the film (captions, slates). */
  children?: ReactNode;
  className?: string;
  /** Mark the poster as the page's LCP image. */
  preloadPoster?: boolean;
};

type Preference = "unknown" | "play" | "still";

function readPreference(): Preference {
  if (typeof window === "undefined") return "unknown";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "still";
  const nav = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } };
  const c = nav.connection;
  if (c?.saveData) return "still";
  if (c?.effectiveType && /(^|-)2g$/.test(c.effectiveType)) return "still";
  return "play";
}

/** Subscribe React to a media query so the component re-renders when it flips. */
function subscribeToMedia(query: string) {
  return (onChange: () => void) => {
    const mq = window.matchMedia(query);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  };
}
const subscribeMotion = subscribeToMedia("(prefers-reduced-motion: reduce)");
const subscribeMobile = subscribeToMedia("(max-width: 767px)");
const readIsMobile = () => window.matchMedia("(max-width: 767px)").matches;
const serverPreference = (): Preference => "unknown";
const serverIsMobile = () => false;

/**
 * Background film with the poster painted first. The video only mounts when
 * motion and data preferences allow it (or the visitor presses Play). It pauses
 * off-screen and exposes one real pause/play button.
 */
export function HeroVideo({
  desktopSrc,
  mobileSrc,
  poster,
  mobilePoster,
  posterAlt,
  controlClassName,
  children,
  className,
  preloadPoster = true,
}: Props) {
  // Server and first client paint agree on "unknown" / desktop; the real values arrive right after hydration.
  const preference = useSyncExternalStore(subscribeMotion, readPreference, serverPreference);
  const isMobile = useSyncExternalStore(subscribeMobile, readIsMobile, serverIsMobile);
  /** The visitor's explicit choice (Play on a reduced-motion device, or a failed video) overrides the preference. */
  const [override, setOverride] = useState<"mount" | "unmount" | null>(null);
  const mounted = override ? override === "mount" : preference === "play";
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const userPaused = useRef(false);

  // Pause when scrolled away, resume when back, unless the visitor paused it.
  useEffect(() => {
    const el = wrapRef.current;
    const video = videoRef.current;
    if (!el || !video || !mounted) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (!userPaused.current) void video.play().catch(() => {});
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [mounted]);

  const toggle = () => {
    const video = videoRef.current;
    if (!mounted) {
      userPaused.current = false;
      setOverride("mount");
      return;
    }
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      void video.play().catch(() => {});
    } else {
      userPaused.current = true;
      video.pause();
    }
  };

  const src = isMobile && mobileSrc ? mobileSrc : desktopSrc;
  const still = isMobile && mobilePoster ? mobilePoster : poster;
  const showControl = preference !== "unknown";
  const label = playing ? "Pause film" : "Play film";

  return (
    <div ref={wrapRef} className={cn("absolute inset-0 overflow-hidden bg-navy", className)}>
      <Image
        src={still}
        alt={posterAlt}
        fill
        sizes="100vw"
        quality={75}
        preload={preloadPoster || undefined}
        loading={preloadPoster ? undefined : "lazy"}
        className="object-cover"
      />
      {mounted ? (
        <video
          key={src}
          ref={videoRef}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-(--ease-standard) motion-reduce:transition-none",
            ready ? "opacity-100" : "opacity-0",
          )}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={still.src}
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
          onPlaying={() => {
            setReady(true);
            setPlaying(true);
          }}
          onPause={() => setPlaying(false)}
          onError={() => {
            setOverride("unmount");
            setReady(false);
            setPlaying(false);
          }}
        >
          <source src={src} type="video/mp4" />
        </video>
      ) : null}
      {children}
      {showControl ? (
        <button
          type="button"
          onClick={toggle}
          aria-label={label}
          aria-pressed={playing}
          className={cn(
            "absolute z-10 inline-flex size-12 items-center justify-center rounded-xs border border-on-navy/60 bg-navy/70 text-on-navy transition-colors duration-(--duration-micro) hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-khaki",
            controlClassName ?? "right-4 bottom-4",
          )}
        >
          {playing ? <Pause className="size-5" aria-hidden="true" /> : <Play className="size-5 translate-x-px" aria-hidden="true" />}
        </button>
      ) : null}
    </div>
  );
}

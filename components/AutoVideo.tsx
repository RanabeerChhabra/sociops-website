"use client";

import { useEffect, useRef } from "react";

/**
 * Muted looping clip that only plays while on screen (saves data and battery on mobile).
 * `name` refers to /public/media/<name>.mp4 with a poster at /public/posters/<name>.jpg.
 */
export default function AutoVideo({ name, className = "", label }: { name: string; className?: string; label?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={`h-full w-full object-cover ${className}`}
      src={`/media/${name}.mp4`}
      poster={`/posters/${name}.jpg`}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
    />
  );
}

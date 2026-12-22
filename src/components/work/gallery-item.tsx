"use client";

import { useEffect, useRef } from "react";

const FRAME =
  "aspect-[16/10] w-full overflow-hidden rounded-lg ring-1 ring-black/10 dark:ring-white/10";

export function GalleryItem({ src, name }: { src: string; name: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isVideo = /\.(mp4|webm)$/.test(src);

  useEffect(() => {
    if (!isVideo) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      const video = videoRef.current;
      if (!video) return;
      if (reduceMotion.matches) video.pause();
      else void video.play().catch(() => undefined);
    };
    sync();
    reduceMotion.addEventListener("change", sync);
    return () => reduceMotion.removeEventListener("change", sync);
  }, [isVideo]);

  if (isVideo) {
    return (
      <div className={FRAME}>
        <video
          ref={videoRef}
          src={src}
          poster={src.replace(/\.(mp4|webm)$/, "-poster.jpg")}
          aria-label={`${name} product demo`}
          muted
          loop
          playsInline
          controls
          className="size-full bg-black/40 object-contain"
        />
      </div>
    );
  }

  return (
    <div className={FRAME}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={`${name} screenshot`}
        loading="lazy"
        decoding="async"
        className="size-full object-cover"
      />
    </div>
  );
}

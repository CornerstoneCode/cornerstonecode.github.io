"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Clip } from "@/lib/media";

function motionBlocked() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const narrow = window.matchMedia("(max-width: 767px)").matches;
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
  // Small screens keep the poster. A looping file would compete with the headline font on a slow connection.
  return reduce || saveData || narrow;
}

function subscribeMotion(onChange: () => void) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const narrow = window.matchMedia("(max-width: 767px)");
  reduce.addEventListener("change", onChange);
  narrow.addEventListener("change", onChange);
  return () => {
    reduce.removeEventListener("change", onChange);
    narrow.removeEventListener("change", onChange);
  };
}

export function MediaLoop({
  clip,
  priority = false,
  className = "",
}: {
  clip: Clip;
  priority?: boolean;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [failed, setFailed] = useState(false);
  const blocked = useSyncExternalStore(subscribeMotion, motionBlocked, () => false);

  useEffect(() => {
    if (blocked) {
      return;
    }
    const node = videoRef.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) {
          return;
        }
        if (entry.isIntersecting) {
          setVisible(true);
        } else {
          node.pause();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [blocked]);

  useEffect(() => {
    const node = videoRef.current;
    if (!node || !visible || blocked || failed) {
      return;
    }
    const narrow = window.matchMedia("(max-width: 767px)").matches;
    const webm = narrow ? clip.webmMobile : clip.webm;
    const mp4 = narrow ? clip.mp4Mobile : clip.mp4;
    if (node.dataset.loaded === mp4) {
      return;
    }
    node.replaceChildren();
    if (webm) {
      const source = document.createElement("source");
      source.src = webm;
      source.type = "video/webm";
      node.appendChild(source);
    }
    const fallback = document.createElement("source");
    fallback.src = mp4;
    fallback.type = "video/mp4";
    node.appendChild(fallback);
    node.dataset.loaded = mp4;
    node.load();
    node.play().catch(() => setFailed(true));
  }, [blocked, clip, failed, visible]);

  return (
    <div className={`absolute inset-0 overflow-hidden bg-ink ${className}`}>
      <Image
        src={clip.poster}
        alt={clip.alt}
        fill
        priority={priority}
        sizes="100vw"
        className="object-cover"
      />
      <video
        ref={videoRef}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${visible && !blocked && !failed ? "opacity-100" : "opacity-0"}`}
        muted
        playsInline
        loop
        preload="none"
        aria-hidden="true"
      />
    </div>
  );
}

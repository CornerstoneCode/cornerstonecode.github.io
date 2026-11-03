"use client";

import { useEffect, useRef } from "react";
import type { FieldMode } from "@/components/build/field-engine";

export function FieldCanvas({
  mode,
  scrollRef,
  onReady,
}: {
  mode: FieldMode;
  scrollRef: { current: number };
  onReady: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onReadyRef = useRef(onReady);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let dispose = () => {};
    let cancelled = false;
    import("@/components/build/field-engine").then(({ mountField }) => {
      if (cancelled || !canvasRef.current) return;
      dispose = mountField(canvasRef.current, {
        mode,
        scrollRef,
        onReady: () => onReadyRef.current(),
      });
    });
    return () => {
      cancelled = true;
      dispose();
    };
  }, [mode, scrollRef]);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />;
}

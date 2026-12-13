"use client";

import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { LaptopDesk, PhoneDesk } from "@/components/art/device-desks";
import { DevicesStage } from "@/components/art/devices-stage";
import { DeskSlab, FieldDesk } from "@/components/art/field-desk";
import { HeroStage } from "@/components/art/hero-stage";
import { WallStage } from "@/components/art/wall-stage";
import { wallScreens } from "@/components/art/wall-screens";
import Link from "next/link";

const frames = ["hero", "desk", "blueprint", "devices", "laptop", "phone", "wall", ...wallScreens.map((screen) => screen.id)] as const;

export function ArtPreview() {
  const frame = useSearchParams().get("frame") ?? "gallery";

  if (frame === "hero") {
    return (
      <div className="fixed inset-0 z-[80] bg-[#14110f]">
        <HeroStage />
      </div>
    );
  }
  if (frame === "desk" || frame === "blueprint") {
    return (
      <div className="fixed inset-0 z-[80] grid place-items-center bg-[#14110f]">
        <div style={{ width: 1080, height: 640 }}>
          <FieldDesk mode={frame === "blueprint" ? "blueprint" : "ui"} />
        </div>
      </div>
    );
  }
  if (frame === "slab") {
    return (
      <div className="fixed inset-0 z-[80] grid place-items-center bg-[#14110f]">
        <div style={{ width: 1080, height: 640 }}>
          <DeskSlab />
        </div>
      </div>
    );
  }
  if (frame === "devices") {
    return (
      <div className="fixed inset-0 z-[80] bg-[#100e0c]">
        <DevicesStage />
      </div>
    );
  }
  if (frame === "laptop") {
    return (
      <div className="fixed inset-0 z-[80] bg-[#14110f]">
        <div className="h-full w-full">
          <LaptopDesk />
        </div>
      </div>
    );
  }
  if (frame === "phone") {
    return (
      <div className="fixed inset-0 z-[80] grid place-items-center bg-[#14110f]">
        <div style={{ width: 390, height: 844 }}>
          <PhoneDesk />
        </div>
      </div>
    );
  }
  if (frame === "wall") {
    const images = Object.fromEntries(wallScreens.map((screen) => [screen.id, `/art/drawn-to-fit/${screen.id}.webp`]));
    return (
      <div className="fixed inset-0 z-[80] bg-[#0c0b0a]">
        <WallStage images={images} />
      </div>
    );
  }
  const screen = wallScreens.find((item) => item.id === frame);
  if (screen) {
    return (
      <div className="fixed inset-0 z-[80] grid place-items-center bg-[#14110f]">
        <div style={{ width: screen.w, height: screen.h }}>{screen.node}</div>
      </div>
    );
  }

  return (
    <div className="bg-ink px-8 py-24 text-bone">
      <p className="font-mono text-[12px] tracking-[0.14em] text-amber uppercase">Art preview · not linked</p>
      <h1 className="mt-4 max-w-xl text-[40px] leading-none tracking-[-0.045em]">Drawn to fit</h1>
      <p className="mt-4 max-w-lg text-bone/70">Still studies for the Build page. The live page is unchanged.</p>
      <div className="mt-10 grid max-w-5xl gap-6">
        {[
          ["/art/drawn-to-fit/stills/hero-1x.webp", "Hero"],
          ["/art/drawn-to-fit/stills/devices.webp", "Devices"],
          ["/art/drawn-to-fit/stills/wall.webp", "Made for one"],
        ].map(([src, caption]) => (
          <figure key={src}>
            <Image src={src} alt={caption} width={1680} height={980} className="h-auto w-full border border-bone/10" />
            <figcaption className="mt-2 font-mono text-[11px] tracking-[0.12em] text-bone/50 uppercase">{caption}</figcaption>
          </figure>
        ))}
      </div>
      <ul className="mt-10 grid max-w-md gap-2 text-sm">
        {frames.map((item) => (
          <li key={item}>
            <Link href={`/art/drawn-to-fit?frame=${item}`} className="text-bone underline decoration-bone/30 underline-offset-4">
              {item}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

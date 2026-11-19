import { DeskFace } from "@/components/art/field-desk";

const depth = 16;

export function HeroStage() {
  return (
    <div className="relative overflow-hidden bg-[#14110f]" style={{ width: 1440, height: 900 }}>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 38% 22% at 64% 78%, rgba(217,137,59,0.16), transparent 70%), radial-gradient(ellipse 30% 18% at 58% 28%, rgba(255,255,255,0.045), transparent 72%)",
        }}
      />
      <div className="absolute" style={{ left: 392, top: 118, width: 990, height: 760, perspective: "1680px", perspectiveOrigin: "46% 42%" }}>
        <div
          className="absolute"
          style={{ left: 0, top: 18, width: 960, height: 560, transform: "rotateX(8deg) rotateY(-16deg)", transformStyle: "preserve-3d" }}
        >
          <div
            className="absolute left-0 right-0"
            style={{
              top: "102%",
              height: 22,
              background: "radial-gradient(ellipse at 50% 0%, rgba(0,0,0,0.82), rgba(0,0,0,0.28) 46%, transparent 74%)",
              filter: "blur(2px)",
              transform: "translateZ(1px)",
            }}
          />
          <div
            className="absolute top-0 bottom-0 left-0"
            style={{
              width: depth,
              background: "linear-gradient(to bottom, #f0e7db 0%, #b7aea3 7%, #5c554c 38%, #1c1916 100%)",
              transformOrigin: "left center",
              transform: "rotateY(90deg)",
            }}
          />
          <div
            className="absolute top-0 right-0 left-0"
            style={{
              height: depth,
              background: "linear-gradient(to right, #f7f1e8 0%, #d5cbc0 16%, #8a8176 55%, #3a342e 100%)",
              transformOrigin: "center top",
              transform: "rotateX(90deg)",
            }}
          />
          <div
            className="absolute right-0 bottom-0 left-0"
            style={{
              height: depth,
              background: "linear-gradient(to top, #0c0b0a, #2a2622 55%, #5a534c)",
              transformOrigin: "center bottom",
              transform: "rotateX(-90deg)",
            }}
          />
          <div
            className="absolute top-0 right-0 bottom-0"
            style={{
              width: depth,
              background: "linear-gradient(#241f1b, #100e0c)",
              transformOrigin: "right center",
              transform: "rotateY(90deg)",
            }}
          />
          <div className="absolute inset-0 overflow-hidden" style={{ transform: `translateZ(${depth}px)` }}>
            <DeskFace />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(115deg, rgba(255,248,240,0.16) 0%, rgba(255,248,240,0.05) 14%, transparent 32%, transparent 78%, rgba(255,248,240,0.04) 100%)",
              }}
            />
            <div
              className="pointer-events-none absolute top-0 right-0 left-0 h-[2px]"
              style={{ background: "linear-gradient(to right, rgba(255,248,240,0.9), rgba(255,248,240,0.35) 42%, rgba(255,248,240,0.08))" }}
            />
            <div
              className="pointer-events-none absolute top-0 bottom-0 left-0 w-[2px]"
              style={{ background: "linear-gradient(to bottom, rgba(255,248,240,0.85), rgba(255,248,240,0.2) 46%, rgba(255,248,240,0.05))" }}
            />
            <div
              className="pointer-events-none absolute bottom-0"
              style={{
                left: "38%",
                width: 28,
                height: 36,
                transform: "translateX(-13px)",
                background: "radial-gradient(ellipse at 50% 100%, rgba(246,215,168,0.95), rgba(217,137,59,0.2) 45%, transparent 72%)",
                filter: "blur(2px)",
              }}
            />
          </div>
          <div
            className="absolute right-0 left-0"
            style={{
              top: "calc(100% + 4px)",
              height: 16,
              background: "radial-gradient(ellipse at 50% 0%, rgba(0,0,0,0.88), rgba(0,0,0,0.35) 42%, transparent 72%)",
              filter: "blur(1.5px)",
              transform: "translateZ(2px)",
            }}
          />
          <div
            className="absolute right-0 left-0 overflow-hidden"
            style={{
              top: "100%",
              height: 150,
              transform: `translateZ(${depth}px)`,
              maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.14) 26%, transparent 52%)",
              WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.14) 26%, transparent 52%)",
            }}
          >
            <div style={{ height: 560, transform: "translateY(100%) scaleY(-1)", transformOrigin: "top center" }}>
              <DeskFace />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

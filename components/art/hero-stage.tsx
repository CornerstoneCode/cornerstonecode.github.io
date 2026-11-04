import { DeskFace } from "@/components/art/field-desk";

export function HeroStage() {
  return (
    <div className="relative overflow-hidden bg-[#14110f]" style={{ width: 1440, height: 900 }}>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 42% 28% at 68% 86%, rgba(217,137,59,0.2), transparent 70%), radial-gradient(ellipse 36% 24% at 50% 40%, rgba(255,255,255,0.04), transparent 72%)",
        }}
      />
      <div className="absolute" style={{ left: 400, top: 176, width: 960, height: 620, perspective: "1500px" }}>
        <div className="relative h-full w-full" style={{ transform: "rotateX(7deg) rotateY(-15deg)", transformStyle: "preserve-3d" }}>
          <div className="absolute inset-0" style={{ transform: "translateZ(7px)", transformStyle: "preserve-3d" }}>
            <DeskFace />
            <div
              className="absolute top-0 bottom-0"
              style={{
                left: "38%",
                width: 18,
                transform: "translateX(-8px) translateZ(1px)",
                background: "radial-gradient(ellipse at 50% 100%, rgba(246,215,168,0.95), rgba(217,137,59,0.15) 42%, transparent 70%)",
                filter: "blur(2px)",
              }}
            />
          </div>
          <div
            className="absolute inset-x-0 bottom-0 h-[7px] bg-[#3a342e]"
            style={{ transformOrigin: "bottom center", transform: "rotateX(90deg)" }}
          />
          <div
            className="absolute inset-y-0 right-0 w-[7px] bg-[#2c2824]"
            style={{ transformOrigin: "right center", transform: "rotateY(90deg)" }}
          />
          <div
            className="absolute inset-x-0 top-full h-[46%] overflow-hidden"
            style={{
              transform: "scaleY(-1)",
              transformOrigin: "top center",
              opacity: 0.5,
              maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.65), transparent 72%)",
              WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.65), transparent 72%)",
            }}
          >
            <DeskFace />
          </div>
        </div>
      </div>
    </div>
  );
}

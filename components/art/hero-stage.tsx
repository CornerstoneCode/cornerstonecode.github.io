import { DeskSlab } from "@/components/art/field-desk";

export function HeroStage() {
  return (
    <div className="relative overflow-hidden bg-[#14110f]" style={{ width: 1440, height: 900 }}>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 40% at 72% 78%, rgba(217,137,59,0.22), transparent 70%), radial-gradient(ellipse 40% 30% at 48% 42%, rgba(255,255,255,0.045), transparent 70%)",
        }}
      />
      <div className="absolute" style={{ left: 390, top: 188, width: 980, height: 600, perspective: "1400px" }}>
        <div
          className="relative h-full w-full"
          style={{
            transform: "rotateX(7deg) rotateY(-15deg)",
            transformStyle: "preserve-3d",
          }}
        >
          <div
            className="absolute -inset-x-8 top-[104%] h-10"
            style={{ background: "radial-gradient(ellipse at center, rgba(217,137,59,0.45), transparent 68%)", filter: "blur(6px)" }}
          />
          <div className="relative h-full w-full" style={{ boxShadow: "0 40px 90px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.16)" }}>
            <DeskSlab />
          </div>
        </div>
      </div>
    </div>
  );
}

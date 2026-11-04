import { LaptopDesk, PhoneDesk } from "@/components/art/device-desks";

export function DevicesStage() {
  return (
    <div className="relative overflow-hidden bg-[#100e0c]" style={{ width: 1600, height: 1000 }}>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 40% 30% at 50% 78%, rgba(255,255,255,0.05), transparent 70%), radial-gradient(ellipse 24% 18% at 46% 62%, rgba(217,137,59,0.2), transparent 70%)",
        }}
      />
      <div className="absolute inset-0" style={{ perspective: "1600px" }}>
        <div className="absolute" style={{ left: 120, top: 90, width: 1360, height: 820, transform: "rotateX(8deg) rotateY(-12deg)", transformStyle: "preserve-3d" }}>
          <div
            className="absolute overflow-hidden bg-[#14110f] shadow-[0_36px_80px_rgba(0,0,0,0.6)]"
            style={{ left: 160, top: 36, width: 980, height: 560, transform: "translateZ(8px)" }}
          >
            <LaptopDesk />
          </div>
          <div
            className="absolute overflow-hidden rounded-[26px] border border-bone/20 bg-[#100e0c] shadow-[0_28px_60px_rgba(0,0,0,0.55)]"
            style={{ left: 430, top: 280, width: 270, height: 500, transform: "translateZ(36px)" }}
          >
            <PhoneDesk />
          </div>
          <div
            className="absolute"
            style={{
              left: 520,
              top: -10,
              width: 2,
              height: 980,
              background: "#f8dcb4",
              boxShadow: "0 0 16px 4px rgba(217,137,59,1), 0 0 42px 12px rgba(217,137,59,0.45)",
              transform: "translateZ(48px)",
            }}
          />
        </div>
      </div>
    </div>
  );
}

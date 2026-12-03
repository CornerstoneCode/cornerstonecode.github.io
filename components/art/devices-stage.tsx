import { LaptopDesk, PhoneDesk } from "@/components/art/device-desks";

const seam = "M 790 48 L 1036 988";

export function DevicesStage() {
  return (
    <div className="relative overflow-hidden bg-[#100e0c]" style={{ width: 1600, height: 1000 }}>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 36% 24% at 58% 82%, rgba(255,255,255,0.05), transparent 70%), radial-gradient(ellipse 18% 14% at 62% 70%, rgba(217,137,59,0.22), transparent 72%)",
        }}
      />
      <div className="absolute inset-0" style={{ perspective: "1800px", perspectiveOrigin: "48% 40%" }}>
        <div className="absolute inset-0" style={{ transform: "rotateX(6deg) rotateY(-9deg)", transformStyle: "preserve-3d" }}>
          <div
            className="absolute overflow-hidden bg-[#0c0b0a] p-[10px] shadow-[0_28px_40px_rgba(0,0,0,0.55)]"
            style={{ left: 64, top: 36, width: 1188, height: 508, transform: "translateZ(20px)" }}
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/30" />
            <div className="pointer-events-none absolute inset-y-0 left-0 w-px bg-white/20" />
            <div className="h-full overflow-hidden">
              <LaptopDesk />
            </div>
          </div>
          <div
            className="absolute bg-[#1a1714] shadow-[0_24px_36px_rgba(0,0,0,0.5)]"
            style={{ left: 868, top: 560, width: 348, height: 424, transform: "translateZ(20px)", borderRadius: 32, padding: 8 }}
          >
            <div className="pointer-events-none absolute top-[18%] -left-[3px] h-10 w-[3px] rounded-l bg-[#5c554c]" />
            <div className="pointer-events-none absolute top-[34%] -right-[3px] h-14 w-[3px] rounded-r bg-[#6a6258]" />
            <div className="h-full overflow-hidden bg-[#100e0c]" style={{ borderRadius: 26 }}>
              <PhoneDesk />
            </div>
          </div>
          <svg
            className="absolute inset-0"
            width="1600"
            height="1000"
            style={{ transform: "translateZ(22px)" }}
            aria-hidden="true"
          >
            <defs>
              <filter id="seam-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="6" />
              </filter>
            </defs>
            <path d={seam} fill="none" stroke="rgba(217,137,59,0.9)" strokeWidth="10" filter="url(#seam-glow)" />
            <path d={seam} fill="none" stroke="#f8dcb4" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

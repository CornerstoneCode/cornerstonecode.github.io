import Image from "next/image";

const shots = [
  { src: "map", x: 250, y: 48, w: 320, h: 200 },
  { src: "schedule", x: 590, y: 36, w: 340, h: 200 },
  { src: "model", x: 950, y: 28, w: 300, h: 200 },
  { src: "inspect", x: 230, y: 270, w: 150, h: 250 },
  { src: "crew", x: 400, y: 280, w: 280, h: 200 },
  { src: "flow", x: 700, y: 268, w: 320, h: 180 },
  { src: "inventory", x: 1040, y: 250, w: 250, h: 190 },
  { src: "watch", x: 250, y: 560, w: 120, h: 120 },
  { src: "kiosk", x: 390, y: 510, w: 230, h: 170 },
  { src: "analytics", x: 640, y: 480, w: 250, h: 180 },
  { src: "approve", x: 910, y: 490, w: 230, h: 160 },
  { src: "pick", x: 1160, y: 500, w: 210, h: 150 },
] as const;

export function WallStage({ images }: { images: Record<string, string> }) {
  return (
    <div className="relative overflow-hidden bg-[#0c0b0a]" style={{ width: 1680, height: 980 }}>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 30% 40% at 12% 70%, rgba(217,137,59,0.18), transparent 70%), radial-gradient(ellipse 50% 40% at 70% 40%, rgba(255,255,255,0.04), transparent 70%)",
        }}
      />
      <div className="absolute" style={{ left: 70, top: 560, width: 180, height: 120 }}>
        {Array.from({ length: 8 }, (_, index) => (
          <div
            key={index}
            className="absolute border border-black/10 bg-[#c5c0b6] shadow-[0_10px_20px_rgba(0,0,0,0.35)]"
            style={{ left: index * 3, top: 70 - index * 7, width: 150, height: 96 }}
          />
        ))}
      </div>
      <div className="absolute" style={{ left: 40, top: 40, width: 1600, height: 900, perspective: "1800px" }}>
        <div style={{ transform: "rotateX(8deg) rotateY(-8deg)", transformStyle: "preserve-3d" }} className="relative h-full w-full">
          {shots.map((shot) => (
            <Image
              key={shot.src}
              src={images[shot.src]}
              alt=""
              width={shot.w}
              height={shot.h}
              className="absolute bg-[#14110f] object-contain shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
              style={{ left: shot.x, top: shot.y, width: shot.w, height: shot.h }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

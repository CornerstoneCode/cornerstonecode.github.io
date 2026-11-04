import Image from "next/image";

const shots = [
  { src: "map", x: 280, y: 20, w: 420, h: 250, z: 30 },
  { src: "schedule", x: 720, y: 0, w: 360, h: 230, z: 10 },
  { src: "model", x: 1100, y: 30, w: 300, h: 190, z: 50 },
  { src: "inspect", x: 180, y: 250, w: 170, h: 280, z: 20 },
  { src: "crew", x: 380, y: 290, w: 300, h: 220, z: 0 },
  { src: "flow", x: 700, y: 250, w: 340, h: 160, z: 40 },
  { src: "inventory", x: 1060, y: 240, w: 280, h: 210, z: 15 },
  { src: "watch", x: 200, y: 560, w: 150, h: 150, z: 60 },
  { src: "kiosk", x: 380, y: 530, w: 200, h: 250, z: 25 },
  { src: "analytics", x: 610, y: 450, w: 280, h: 200, z: 5 },
  { src: "approve", x: 910, y: 470, w: 250, h: 170, z: 35 },
  { src: "pick", x: 1180, y: 480, w: 220, h: 170, z: 8 },
] as const;

export function WallStage({ images }: { images: Record<string, string> }) {
  return (
    <div className="relative overflow-hidden bg-[#100e0c]" style={{ width: 1680, height: 980 }}>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 28% 50% at 8% 62%, rgba(217,137,59,0.28), transparent 70%), radial-gradient(ellipse 55% 42% at 62% 38%, rgba(255,248,236,0.08), transparent 68%)",
        }}
      />
      <div className="absolute" style={{ left: 36, top: 250, width: 250, height: 420, perspective: "900px" }}>
        {Array.from({ length: 7 }, (_, index) => (
          <Image
            key={index}
            src={images.template}
            alt=""
            width={230}
            height={144}
            className="absolute shadow-[0_16px_30px_rgba(0,0,0,0.45)]"
            style={{ left: index * 4, top: 250 - index * 14, width: 230, height: 144, transform: `rotateX(8deg) translateZ(${index * 2}px)` }}
          />
        ))}
      </div>
      <div className="absolute" style={{ left: 20, top: 10, width: 1640, height: 940, perspective: "1400px" }}>
        <div className="relative h-full w-full" style={{ transform: "rotateX(10deg) rotateY(-14deg)", transformStyle: "preserve-3d" }}>
          {shots.map((shot) => (
            <Image
              key={shot.src}
              src={images[shot.src]}
              alt=""
              width={shot.w}
              height={shot.h}
              className="absolute bg-[#1a1714] object-cover shadow-[0_22px_40px_rgba(0,0,0,0.5)]"
              style={{ left: shot.x, top: shot.y, width: shot.w, height: shot.h, transform: `translateZ(${shot.z}px)` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

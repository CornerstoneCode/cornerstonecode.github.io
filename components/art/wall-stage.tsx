import Image from "next/image";

const shots = [
  { src: "map", x: 250, y: 8, w: 440, h: 272, z: 30 },
  { src: "schedule", x: 710, y: 0, w: 380, h: 235, z: 12 },
  { src: "model", x: 1110, y: 24, w: 300, h: 188, z: 48 },
  { src: "inspect", x: 150, y: 250, w: 168, h: 268, z: 22 },
  { src: "crew", x: 340, y: 300, w: 300, h: 232, z: 4 },
  { src: "flow", x: 660, y: 250, w: 400, h: 186, z: 40 },
  { src: "inventory", x: 1080, y: 230, w: 270, h: 198, z: 16 },
  { src: "watch", x: 130, y: 540, w: 118, h: 190, z: 64 },
  { src: "kiosk", x: 270, y: 530, w: 168, h: 274, z: 28 },
  { src: "analytics", x: 460, y: 530, w: 280, h: 184, z: 8 },
  { src: "approve", x: 760, y: 470, w: 280, h: 175, z: 36 },
  { src: "pick", x: 1060, y: 460, w: 250, h: 190, z: 10 },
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

import { socialImage } from "@/lib/brand-images";

export const dynamic = "force-static";

export const alt =
  "CornerstoneCode — we build, connect, and modernize the software your business runs on. Birmingham, Alabama.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return socialImage();
}

import { socialImage } from "@/lib/brand-images";

export const alt = "CornerstoneCode — software consultancy in Birmingham, Alabama";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return socialImage();
}

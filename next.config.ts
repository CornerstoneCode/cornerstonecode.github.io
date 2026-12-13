import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // Folder URLs (/about/index.html) so GitHub Pages can serve clean paths.
  trailingSlash: true,
};

export default nextConfig;

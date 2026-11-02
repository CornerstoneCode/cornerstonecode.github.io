import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/services/build", destination: "/build", permanent: true },
      { source: "/services/connect", destination: "/connect", permanent: true },
      { source: "/services/modernize", destination: "/modernize", permanent: true },
      { source: "/services/lead", destination: "/lead", permanent: true },
    ];
  },
};

export default nextConfig;

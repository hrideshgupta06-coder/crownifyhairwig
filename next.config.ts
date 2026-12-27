import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Writes /privacy-policy/index.html, so clean URLs work on plain Nginx.
  trailingSlash: true,
  // A static export has no image server; files in /public/images are already WebP.
  images: { unoptimized: true },
};

export default nextConfig;

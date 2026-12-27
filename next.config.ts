import type { NextConfig } from "next";
// Checks the env settings first, so a typing mistake stops the build straight away.
import "./data/env";

const nextConfig: NextConfig = {
  output: "export",
  // Writes /privacy-policy/index.html, so clean URLs work on plain Nginx.
  trailingSlash: true,
  // A static export has no image server; files in /public/images are already WebP.
  images: { unoptimized: true },
};

export default nextConfig;

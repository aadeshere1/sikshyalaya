import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Set via NEXT_PUBLIC_BASE_PATH env var in CI (e.g. /sikshyalaya for GitHub Pages)
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;

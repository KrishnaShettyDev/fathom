import type { NextConfig } from "next";
const config: NextConfig = {
  output: "export",
  allowedDevOrigins: ["127.0.0.1"],
  trailingSlash: true,
  images: { unoptimized: true },
};
export default config;

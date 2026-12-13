import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const previewHost = process.env.PORTFOLIO_PREVIEW_HOST;

const nextConfig: NextConfig = {
  // Opt in to live updates on a single local preview host when testing on a phone.
  allowedDevOrigins: previewHost ? [previewHost] : undefined,
  // The default bottom-left badge covers Work on narrow screens.
  devIndicators: false,
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;

// Lets `next dev` resolve the Cloudflare runtime context (bindings, env) the
// same way the deployed Worker does. No-op outside development.
initOpenNextCloudflareForDev();

// Configuration for Next.js itself (build + runtime options).
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // "standalone" makes the build output a self-contained server folder, which
  // is what our Dockerfile copies and runs (node server.js).
  output: "standalone",
  images: {
    // Allow next/image to load images from any HTTPS host — needed so our
    // Supabase Storage image URLs are permitted.
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
  experimental: {
    // Gallery uploads travel to the Server Action as form data, and the
    // default limit is 1 MB. Keep this above the 5 MB cap in src/lib/storage.ts.
    serverActions: { bodySizeLimit: "6mb" },
  },
};

export default nextConfig;

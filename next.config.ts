import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Vercel's image optimizer returns HTTP 402
    // (OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED) once the plan's
    // transformation quota is used up, which breaks every <Image> on the
    // site. Serving the files straight from /public avoids the optimizer
    // entirely. The sources in public/images are sized for direct use.
    unoptimized: true,
  },
};

export default nextConfig;

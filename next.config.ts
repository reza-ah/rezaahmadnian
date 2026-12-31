import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  // Permanent redirects from the old WordPress URLs that Google still
  // knows (found in Search Console, 2026-12-31) to their new equivalents,
  // so their indexing history carries over instead of hitting a 404.
  async redirects() {
    return [
      { source: "/en/home", destination: "/en", permanent: true },
      { source: "/en/about-2", destination: "/en/about", permanent: true },
      { source: "/contact-us", destination: "/fa#contact", permanent: true },
      {
        source: "/portfolio-items/:path*",
        destination: "/fa/works",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

import type { NextConfig } from "next";

const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-inline' 'unsafe-eval'
    https://www.googletagmanager.com
    https://www.google-analytics.com
    https://ssl.google-analytics.com
    https://tagmanager.google.com
    https://va.vercel-scripts.com;
  style-src 'self' 'unsafe-inline'
    https://fonts.googleapis.com;
  font-src 'self'
    https://fonts.gstatic.com;
  img-src 'self' data: blob:
    https://www.google-analytics.com
    https://www.googletagmanager.com;
  media-src 'self';
  connect-src 'self'
    https://www.google-analytics.com
    https://www.googletagmanager.com
    https://analytics.google.com
    https://va.vercel-scripts.com
    https://vitals.vercel-insights.com;
  frame-src 'none';
  object-src 'none';
  base-uri 'self';
  form-action 'self';
  frame-ancestors 'none';
  upgrade-insecure-requests;
`
  .replace(/\s{2,}/g, " ")
  .trim();

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  },
  compress: true,
  poweredByHeader: false,
  redirects: async () => [
    {
      source: "/blog/why-every-indian-business-needs-a-website-in-2025",
      destination: "/blog/why-your-business-needs-a-website",
      permanent: true,
    },
    {
      source: "/blog/website-development-cost-india-2025",
      destination: "/blog/website-development-cost-india",
      permanent: true,
    },
  ],
  // Visitors outside India get the brochure with dollar prices, unless they asked for rupees
  rewrites: async () => ({
    beforeFiles: [
      {
        source: "/Brochure.pdf",
        has: [{ type: "header", key: "x-vercel-ip-country", value: "(?!IN$).+" }],
        missing: [{ type: "query", key: "currency", value: "INR" }],
        destination: "/Brochure-USD.pdf",
      },
    ],
    afterFiles: [],
    fallback: [],
  }),
  headers: async () => [
    {
      source: "/(.*)",
      headers: [
        {
          key: "Content-Security-Policy",
          value: ContentSecurityPolicy,
        },
        {
          key: "X-Frame-Options",
          value: "DENY",
        },
        {
          key: "X-Content-Type-Options",
          value: "nosniff",
        },
        {
          key: "Referrer-Policy",
          value: "strict-origin-when-cross-origin",
        },
        {
          key: "Permissions-Policy",
          value: "camera=(), microphone=(), geolocation=()",
        },
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains; preload",
        },
        {
          key: "X-DNS-Prefetch-Control",
          value: "on",
        },
      ],
    },
    {
      source: "/public/(.*)",
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=31536000, immutable",
        },
      ],
    },
  ],
};

export default nextConfig;

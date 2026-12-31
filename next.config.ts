import type { NextConfig } from "next";

const HOME_LINK_HEADER = [
  '</llms.txt>; rel="describedby"; type="text/plain"; title="LLM Site Summary"',
  '</llms-full.txt>; rel="alternate"; type="text/plain"; title="Full LLM Context"',
  '</index.md>; rel="alternate"; type="text/markdown"; title="Markdown Representation"',
  '</.well-known/mcp/server-card.json>; rel="service-meta"; type="application/json"; title="MCP Server Card"',
  '</api/mcp>; rel="service"; type="application/json"; title="MCP Endpoint"',
  '</sitemap.xml>; rel="sitemap"; type="application/xml"',
  '</rss.xml>; rel="alternate"; type="application/rss+xml"; title="AssignmentsPlus Study Guides RSS"',
].join(", ");

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  trailingSlash: false,
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/",
        headers: [
          { key: "Link", value: HOME_LINK_HEADER },
          { key: "Vary", value: "Accept" },
        ],
      },
      {
        source: "/:path*\\.(png|jpg|jpeg|svg|webp|ico|woff|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/(llms\\.txt|llms-full\\.txt|index\\.md|robots\\.txt|sitemap\\.xml|rss\\.xml|api/mcp)",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "X-Robots-Tag", value: "all" },
        ],
      },
      {
        source: "/.well-known/(.*)",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Content-Type", value: "application/json; charset=utf-8" },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;

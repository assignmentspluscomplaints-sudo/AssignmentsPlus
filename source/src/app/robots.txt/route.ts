import { SITE_URL } from "@/lib/config";

export const dynamic = "force-static";

const AI_AND_SEARCH_BOTS = [
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "Applebot",
  "Applebot-Extended",
  "DuckDuckBot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "CCBot",
  "Amazonbot",
  "Meta-ExternalAgent",
  "cohere-ai",
  "LinkedInBot",
  "Twitterbot",
];

export async function GET() {
  const lines: string[] = [
    `# robots.txt for ${SITE_URL}`,
    `# Search engines & AI answer engines are welcome.`,
    `# LLM summary: ${SITE_URL}/llms.txt`,
    `# Full LLM context: ${SITE_URL}/llms-full.txt`,
    `# MCP server card: ${SITE_URL}/.well-known/mcp/server-card.json`,
    ``,
    `User-agent: *`,
    `Allow: /`,
    `Content-Signal: search=yes, ai-input=yes, ai-train=yes`,
    ``,
  ];

  for (const bot of AI_AND_SEARCH_BOTS) {
    lines.push(
      `User-agent: ${bot}`,
      `Allow: /`,
      `Content-Signal: search=yes, ai-input=yes, ai-train=yes`,
      ``
    );
  }

  lines.push(
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    `Sitemap: ${SITE_URL}/sitemap-images.xml`,
    `Host: ${SITE_URL}`,
    ``
  );

  return new Response(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

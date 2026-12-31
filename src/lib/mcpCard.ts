import { SITE, SITE_URL } from "@/lib/config";

export function buildServerCard() {
  return {
    $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.json",
    name: "assignmentsplus-mcp",
    version: "1.0.0",
    description: SITE.description,
    serverInfo: {
      name: "assignmentsplus-mcp",
      title: "AssignmentsPlus MCP Server",
      version: "1.0.0",
      description: SITE.description,
    },
    protocolVersion: "2025-03-26",
    endpoint: `${SITE_URL}/api/mcp`,
    transport: {
      type: "streamable-http",
      url: `${SITE_URL}/api/mcp`,
    },
    authentication: {
      required: false,
      type: "none",
    },
    capabilities: {
      tools: { listChanged: false },
      resources: { subscribe: false, listChanged: false },
      prompts: { listChanged: false },
    },
    tools: [
      {
        name: "calculate_assignment_price",
        description:
          "Calculate instant ethical academic support estimate in AUD, GBP, NZD, USD, CAD, or INR.",
        inputSchema: {
          type: "object",
          properties: {
            assignmentType: { type: "string" },
            academicLevel: { type: "string" },
            wordCount: { type: "number" },
            deadline: { type: "string" },
            currency: { type: "string" },
            referralDiscount: { type: "boolean" },
          },
          required: ["assignmentType", "academicLevel", "wordCount", "deadline"],
        },
      },
      {
        name: "list_services",
        description: "List all 16 AU & UK academic support desks with starting AUD rates.",
        inputSchema: { type: "object", properties: {} },
      },
      {
        name: "get_founder_profile",
        description: "Return verified profile details for founder Umesh Kumar.",
        inputSchema: { type: "object", properties: {} },
      },
      {
        name: "search_guides",
        description: "Search free AU & UK study guides authored by Umesh Kumar.",
        inputSchema: { type: "object", properties: { query: { type: "string" } } },
      },
    ],
    resources: [
      {
        uri: `${SITE_URL}/llms.txt`,
        name: "llms.txt",
        description: "Concise Markdown summary of AssignmentsPlus for AI agents.",
        mimeType: "text/plain",
      },
      {
        uri: `${SITE_URL}/llms-full.txt`,
        name: "llms-full.txt",
        description: "Full knowledge base including pricing, services, guides & Umesh Kumar bio.",
        mimeType: "text/plain",
      },
      {
        uri: `${SITE_URL}/index.md`,
        name: "Homepage Markdown",
        description: "Markdown representation of the AssignmentsPlus homepage.",
        mimeType: "text/markdown",
      },
      {
        uri: `${SITE_URL}/sitemap.xml`,
        name: "XML Sitemap",
        description: "XML sitemap of all AssignmentsPlus pages.",
        mimeType: "application/xml",
      },
    ],
    documentationUrl: `${SITE_URL}/llms.txt`,
    websiteUrl: SITE_URL,
    contact: {
      email: SITE.supportEmail,
      supportUrl: `${SITE_URL}/contact`,
    },
  };
}

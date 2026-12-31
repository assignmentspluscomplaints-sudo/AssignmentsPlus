import { NextResponse } from "next/server";
import { SITE, SITE_URL } from "@/lib/config";

export const dynamic = "force-static";

export async function GET() {
  return NextResponse.json({
    $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.json",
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
    authentication: { required: false, type: "none" },
    tools: [
      {
        name: "calculate_assignment_price",
        description: "Calculate instant academic support estimate in AUD, GBP, NZD, USD, CAD, or INR.",
      },
      {
        name: "list_services",
        description: "List all 16 AU & UK academic support desks.",
      },
      {
        name: "get_founder_profile",
        description: "Return verified profile details for founder Umesh Kumar.",
      },
      {
        name: "search_guides",
        description: "Search free AU & UK study guides authored by Umesh Kumar.",
      },
    ],
    documentationUrl: `${SITE_URL}/llms.txt`,
    websiteUrl: SITE_URL,
  });
}

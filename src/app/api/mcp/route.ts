import { NextResponse } from "next/server";
import { FOUNDER, SITE, SITE_URL } from "@/lib/config";
import { calculateQuote } from "@/lib/pricing";
import { SERVICES } from "@/data/services";
import { STUDY_GUIDES } from "@/data/guides";

export async function GET() {
  return NextResponse.json({
    name: "assignmentsplus-mcp",
    version: "1.0.0",
    description: SITE.description,
    endpoint: `${SITE_URL}/api/mcp`,
    docs: `${SITE_URL}/llms.txt`,
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const id = body?.id ?? null;
    const method = body?.method;
    const params = body?.params || {};

    if (method === "initialize") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: "2025-03-26",
          serverInfo: { name: "assignmentsplus-mcp", version: "1.0.0" },
          capabilities: { tools: {} },
        },
      });
    }

    if (method === "tools/list") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          tools: [
            {
              name: "calculate_assignment_price",
              description: "Calculate instant quote in AUD, GBP, NZD, USD, CAD, or INR.",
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
            { name: "list_services", description: "List all 16 services.", inputSchema: { type: "object", properties: {} } },
            { name: "get_founder_profile", description: "Get Umesh Kumar verified bio.", inputSchema: { type: "object", properties: {} } },
            {
              name: "search_guides",
              description: "Search AU & UK study guides.",
              inputSchema: { type: "object", properties: { query: { type: "string" } } },
            },
          ],
        },
      });
    }

    if (method === "tools/call") {
      const name = params?.name;
      const args = params?.arguments || {};
      let payload: unknown = null;

      if (name === "calculate_assignment_price") {
        payload = calculateQuote({
          assignmentType: String(args.assignmentType || "essay"),
          academicLevel: String(args.academicLevel || "undergraduate"),
          wordCount: Number(args.wordCount || 2000),
          deadline: String(args.deadline || "14_days"),
          currency: String(args.currency || "AUD"),
          referralDiscount: Boolean(args.referralDiscount),
        });
      } else if (name === "list_services") {
        payload = SERVICES.map((s) => ({
          slug: s.slug,
          title: s.title,
          category: s.category,
          startingAud: s.startingAud,
          url: `${SITE_URL}/services/${s.slug}`,
        }));
      } else if (name === "get_founder_profile") {
        payload = {
          name: FOUNDER.name,
          alternateName: FOUNDER.alternateName,
          role: FOUNDER.role,
          location: FOUNDER.location,
          profileUrl: FOUNDER.profileUrl,
          linkedinUrl: FOUNDER.linkedinUrl,
          education: FOUNDER.education,
          certifications: FOUNDER.certifications,
          sameAs: FOUNDER.sameAs,
        };
      } else if (name === "search_guides") {
        const q = String(args.query || "").trim().toLowerCase();
        payload = STUDY_GUIDES.filter(
          (g) =>
            !q ||
            g.title.toLowerCase().includes(q) ||
            g.excerpt.toLowerCase().includes(q) ||
            g.region.toLowerCase().includes(q)
        ).map((g) => ({
          title: g.title,
          region: g.region,
          quickAnswer: g.quickAnswer,
          url: `${SITE_URL}/guides/${g.slug}`,
        }));
      } else {
        return NextResponse.json(
          { jsonrpc: "2.0", id, error: { code: -32601, message: `Unknown tool: ${name}` } },
          { status: 404 }
        );
      }

      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: JSON.stringify(payload, null, 2) }] },
      });
    }

    return NextResponse.json(
      { jsonrpc: "2.0", id, error: { code: -32601, message: `Unsupported method: ${method}` } },
      { status: 400 }
    );
  } catch {
    return NextResponse.json(
      { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Invalid JSON" } },
      { status: 400 }
    );
  }
}

import { NextResponse } from "next/server";
import { buildServerCard } from "@/lib/mcpCard";

export const dynamic = "force-static";

export async function GET() {
  return NextResponse.json(buildServerCard(), {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=300",
    },
  });
}

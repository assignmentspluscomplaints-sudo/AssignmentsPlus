import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const accept = req.headers.get("accept") || "";

  // Serve clean Markdown to agents requesting Accept: text/markdown on "/"
  if (
    pathname === "/" &&
    accept.includes("text/markdown") &&
    !accept.includes("text/html")
  ) {
    return NextResponse.rewrite(new URL("/index.md", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/"],
};

import { NextResponse, type NextRequest } from "next/server";

const PRODUCTION_HOST = "insigniaonline.in";

/**
 * Permanent redirect from *.vercel.app to the production domain.
 * Off by default. Enable it in Vercel only after insigniaonline.in serves this build:
 * set env REDIRECT_VERCEL_TO_PRODUCTION=1 and redeploy.
 */
export function middleware(req: NextRequest) {
  if (process.env.REDIRECT_VERCEL_TO_PRODUCTION !== "1") return NextResponse.next();

  const host = (req.headers.get("host") || "").split(":")[0].toLowerCase();
  const isVercelHost = host.endsWith(".vercel.app");

  if (isVercelHost) {
    const url = req.nextUrl.clone();
    url.protocol = "https:";
    url.host = PRODUCTION_HOST;
    url.port = "";
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/:path*"],
};

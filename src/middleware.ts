import { NextResponse, type NextRequest } from "next/server";

/**
 * Forge demo hosting: https://www.kushbatra.com/website/<slug>/...
 *
 * Each demo site lives on its own git branch `website/<slug>` as static files in
 * `public/website/<slug>/`. Vercel gives that branch a stable preview alias:
 *   https://<project>-git-website-<slug>-<scope>.vercel.app
 * In production this middleware proxies /website/<slug>/* to that alias, so a demo
 * goes live by pushing its branch, with no change to main.
 *
 * On preview deployments (including the demo branch itself) it does nothing, and the
 * branch serves its own static files.
 *
 * Preview deployments are behind Vercel Authentication. Enable "Protection Bypass for
 * Automation" in the Vercel project settings: Vercel then sets
 * VERCEL_AUTOMATION_BYPASS_SECRET, which is sent server-side as a request header on the
 * proxied request and never reaches the browser.
 */

export const config = { matcher: ["/website/:path*"] };

const PROJECT = process.env.FORGE_DEMO_PROJECT ?? "kushbatradotcom";
const SCOPE = process.env.FORGE_DEMO_SCOPE ?? "kush2522";
// Keep in sync with websitebuilder/framework/demo/publish-demo.mjs. The alias label
// must stay within 63 chars, so the slug can be at most 26 chars.
const SLUG = /^[a-z0-9](?:[a-z0-9-]{0,24}[a-z0-9])?$/;

export function middleware(request: NextRequest) {
  if (process.env.VERCEL_ENV !== "production") return NextResponse.next();

  const site = request.nextUrl.pathname.split("/")[2] ?? "";
  if (!SLUG.test(site)) return NextResponse.next();

  const target = new URL(
    `${request.nextUrl.pathname}${request.nextUrl.search}`,
    `https://${PROJECT}-git-website-${site}-${SCOPE}.vercel.app`,
  );
  // Sent as a request header, never as a query parameter, so the secret can't show up in
  // rewrite URLs, logs or the browser.
  const headers = new Headers(request.headers);
  const bypass = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
  if (bypass) headers.set("x-vercel-protection-bypass", bypass);

  const response = NextResponse.rewrite(target, { request: { headers } });
  // Demos are samples: keep them out of search results and away from the main site's SEO.
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

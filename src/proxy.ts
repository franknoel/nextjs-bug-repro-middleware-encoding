import createI18nProxy from "next-intl/middleware";
import { type NextRequest } from "next/server";

import { generateCspHeader } from "@/helpers/csp";
import { routingConfig } from "@/i18n/routing";

/**
 * Custom configuration for the proxy.
 *
 * Match all pathnames except for:
 * - API routes
 * - Static files or image optimization
 * - Vercel's internal routes
 * - The ones containing a dot (e.g. `favicon.ico`)
 *
 * IMPORTANT:
 * - Since the default locale is optional, the proxy should run on requests without a locale as well.
 *   Following Next.js' documentation and ignoring prefetches will result in 404 errors.
 * - The `matcher` array use a logical `or`, meaning that the proxy will be executed if any of the patterns match.
 *
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/proxy#matcher
 * @see https://next-intl-docs.vercel.app/docs/getting-started/app-router#middleware
 * @see https://next-intl-docs.vercel.app/docs/routing/middleware#matcher-no-prefix
 */

export const config = {
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};

/**
 * The proxy function.
 *
 * This function is responsible for handling the internationalized routing.
 * It's also setting the Content Security Policy (CSP) header.
 *
 * IMPORTANT:
 * This file is ran on the Edge Runtime, so it should be kept as small as possible.
 * We should also avoid importing dependencies that aren't supported, as it could lead to crashes.
 *
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/proxy
 * @see https://nextjs.org/docs/app/guides/content-security-policy
 * @see https://next-intl-docs.vercel.app/docs/routing/middleware#composing-other-middlewares
 */

export function proxy(request: NextRequest) {
  const cspHeader = generateCspHeader();

  const handleI18nRouting = createI18nProxy(routingConfig);
  const response = handleI18nRouting(request);

  response.headers.set("Content-Security-Policy", cspHeader);

  return response;
}

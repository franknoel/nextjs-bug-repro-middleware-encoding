import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

/**
 * Wrapper configuration for `next-intl`.
 *
 * @see https://next-intl-docs.vercel.app/docs/getting-started/app-router#next-config
 */

const withNextIntl = createNextIntlPlugin();

/**
 * Next.js configuration.
 *
 * @see https://nextjs.org/docs/app/api-reference/config/next-config-js#typescript
 */

const nextConfig: NextConfig = {
  reactStrictMode: true,
};

export default withNextIntl(nextConfig);

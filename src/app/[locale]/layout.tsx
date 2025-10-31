import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { AVAILABLE_LOCALES } from "@/i18n";
import { validateLocale } from "@/i18n/validation";

/**
 * Locale layout of the Next.js App router.
 *
 * @see https://next-intl-docs.vercel.app/docs/getting-started/app-router#layout
 * @see https://next-intl-docs.vercel.app/docs/getting-started/app-router/with-i18n-routing#add-setrequestlocale-to-all-relevant-layouts-and-pages
 */

const LocaleLayout = async ({ children, params }: LayoutProps<"/[locale]">) => {
  const { locale } = await params;

  validateLocale(locale);
  setRequestLocale(locale);

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
};

/**
 * Generate the static parameters for the locale layout.
 *
 * This is needed since this layout is used in a dynamic route.
 *
 * @see https://nextjs.org/docs/app/building-your-application/routing/dynamic-routes
 * @see https://next-intl-docs.vercel.app/docs/getting-started/app-router#add-generatestaticparams-to-applocalelayouttsx
 */

export const generateStaticParams = async () => {
  return AVAILABLE_LOCALES.map((locale) => ({ locale }));
};

export default LocaleLayout;

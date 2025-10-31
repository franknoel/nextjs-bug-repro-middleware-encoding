import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";

import { validateLocale } from "@/i18n/validation";

/**
 * Page server component.
 *
 * @see https://nextjs.org/docs/app/building-your-application/routing/dynamic-routes#optional-catch-all-segments
 * @see https://next-intl-docs.vercel.app/docs/getting-started/app-router/with-i18n-routing#add-setrequestlocale-to-all-relevant-layouts-and-pages
 */

const Page = async ({ params }: PageProps<"/[locale]">) => {
  const { locale } = await params;

  validateLocale(locale);
  setRequestLocale(locale);

  const t = await getTranslations();

  return <h1>{t("website")}</h1>;
};

export default Page;

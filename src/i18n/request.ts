import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import "server-only";

import { LOCALES } from ".";
import EN_DICTIONARY from "./en";
import FR_DICTIONARY from "./fr";
import { routingConfig } from "./routing";

// Define a dictionary of messages with each locale.

const MESSAGES = {
  [LOCALES.EN]: EN_DICTIONARY,
  [LOCALES.FR]: FR_DICTIONARY,
};

/**
 * Get the request configuration for `next-intl` (used in `next.config.js`).
 *
 * @see https://next-intl-docs.vercel.app/docs/getting-started/app-router#i18nts
 */

const requestConfig = getRequestConfig(async ({ requestLocale }) => {
  const requestedLocale = await requestLocale;

  const locale = hasLocale(routingConfig.locales, requestedLocale) ? requestedLocale : routingConfig.defaultLocale;

  return {
    locale,
    messages: MESSAGES[locale],
  };
});

export default requestConfig;

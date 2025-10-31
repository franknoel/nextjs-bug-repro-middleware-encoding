import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";

import { AVAILABLE_LOCALES, LOCALES } from ".";

/**
 * Validate a locale string from a route parameter and assert its type.
 *
 * @param locale - The locale string to validate.
 *
 * @throws Will call `notFound()` if the locale is not valid.
 *
 * IMPORTANT:
 * This function should not be moved to the other i18n files, as it requires Dynamic Code Evaluation with `notFound()`.
 * The other i18n files are imported on the Middleware, which use the Edge Runtime and do not support Dynamic Code Evaluation.
 */

export function validateLocale(locale: string): asserts locale is LOCALES {
  if (!hasLocale(AVAILABLE_LOCALES, locale)) {
    notFound();
  }
}

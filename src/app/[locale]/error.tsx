"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";

// Type definition for the ErrorPage component props.

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

/**
 * ErrorPage component.
 *
 * Must be a client component as it requires side effects.
 *
 * @see https://nextjs.org/docs/app/building-your-application/routing/error-handling#how-errorjs-works
 */

const ErrorPage = ({ error }: Props) => {
  const t = useTranslations();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return <h1>{t("error")}</h1>;
};

export default ErrorPage;

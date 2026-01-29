import { getRequestConfig } from "next-intl/server";

// English comments as requested.
// For now, we only support pt-BR, but this file is ready for more locales later.
export default getRequestConfig(async () => {
  const locale = "pt-BR";

  return {
    locale,
    messages: (await import(`./messages/${locale}.json`)).default,
  };
});

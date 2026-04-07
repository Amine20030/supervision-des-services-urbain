import {notFound} from 'next/navigation';
import {getRequestConfig} from 'next-intl/server';

export const locales = ['ar-ma', 'fr', 'en'];

export default getRequestConfig(async ({requestLocale}) => {
  let locale = await requestLocale;
  
  if (!locale || !locales.includes(locale as any)) {
    locale = 'ar-ma'; // default to ar-ma
  }

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default
  };
});

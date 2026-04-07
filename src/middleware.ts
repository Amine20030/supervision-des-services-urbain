import createMiddleware from 'next-intl/middleware';
import { locales } from './i18n';

export default createMiddleware({
  locales,
  defaultLocale: 'ar-ma',
});

export const config = {
  // Match only internationalized pathnames
  matcher: ['/', '/(ar-ma|fr|en)/:path*']
};

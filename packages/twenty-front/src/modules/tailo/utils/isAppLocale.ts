import { type AppLocale, APP_LOCALES } from 'twenty-shared/translations';

export const isAppLocale = (locale: string): locale is AppLocale =>
  Object.keys(APP_LOCALES).includes(locale);

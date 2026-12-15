import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import HttpApi from 'i18next-http-backend';
import dayjs from 'dayjs';
import 'dayjs/locale/ar';

import { languageArray } from './languages';

i18n
  .use(initReactI18next)
  .use(LanguageDetector)
  .use(HttpApi)
  .init({
    ns: ['translation', 'errors', 'common'],
    defaultNS: 'translation',
    fallbackLng: 'en',
    supportedLngs: languageArray,
    detection: {
      order: ['cookie', 'htmlTag', 'localStorage', 'path', 'subdomain'],
      caches: ['cookie'],
    },
    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json',
    },
    // debug: true,
  });

// dayjs formats month and weekday names from its own locale files, not from
// i18next. Keep the two in step so a calendar month is written in the language
// the page is in.
//
// Only Arabic is loaded above, so a language dayjs has no file for has to be
// pointed back at English explicitly. Passing an unloaded name leaves dayjs on
// whichever locale it held before, which is how a switch from Arabic to French
// kept Arabic month names.
const loadedDayjsLocale = (lng: string): string =>
  Object.prototype.hasOwnProperty.call(dayjs.Ls, lng) ? lng : 'en';

i18n.on('languageChanged', (lng) => {
  dayjs.locale(loadedDayjsLocale(lng));
});

export default i18n;

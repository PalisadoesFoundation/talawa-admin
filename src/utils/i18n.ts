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
// the page is in; a language dayjs has no file for keeps English, as before.
i18n.on('languageChanged', (lng) => {
  dayjs.locale(lng);
});

export default i18n;

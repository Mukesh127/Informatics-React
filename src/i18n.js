import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

// Translations are bundled (imported) rather than fetched at runtime so the
// site works when served from any path AND when opened directly via file://
// (browsers block fetch/XHR over file://, which would break an HTTP backend).
import en from '../public/locales/en/translation.json'
import hi from '../public/locales/hi/translation.json'
import ta from '../public/locales/ta/translation.json'
import te from '../public/locales/te/translation.json'
import bn from '../public/locales/bn/translation.json'
import mr from '../public/locales/mr/translation.json'
import gu from '../public/locales/gu/translation.json'
import kn from '../public/locales/kn/translation.json'
import ml from '../public/locales/ml/translation.json'

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    supportedLngs: ['en', 'hi', 'ta', 'te', 'bn', 'mr', 'gu', 'kn', 'ml'],
    resources: {
      en: { translation: en },
      hi: { translation: hi },
      ta: { translation: ta },
      te: { translation: te },
      bn: { translation: bn },
      mr: { translation: mr },
      gu: { translation: gu },
      kn: { translation: kn },
      ml: { translation: ml },
    },
    detection: {
      // ?lng=hi in the URL (used by the static shell's language links) wins over saved choice
      order: ['querystring', 'localStorage', 'navigator'],
      lookupQuerystring: 'lng',
      caches: ['localStorage'],
      lookupLocalStorage: 'informatics-lang',
    },
    interpolation: {
      escapeValue: false,
    },
  })

export default i18n

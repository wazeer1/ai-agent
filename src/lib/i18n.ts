import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import HttpBackend from 'i18next-http-backend'

// Initialize i18n instance
i18n
  .use(HttpBackend) // Load translations via HTTP backend
  .use(LanguageDetector) // Detect user language
  .use(initReactI18next) // Bind react-i18next to i18n
  .init({
    fallbackLng: 'en',
    debug: false,
    supportedLngs: ['en', 'fr', 'es', 'de'], // Add your supported languages here
    interpolation: {
      escapeValue: false, // React already escapes
    },
    detection: {
      order: ['querystring', 'cookie', 'localStorage', 'navigator', 'htmlTag', 'path', 'subdomain'],
      caches: ['localStorage', 'cookie'],
    },
    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json', // Path to translation files
    },
    react: {
      useSuspense: true,
    },
  })

export default i18n

import { createI18n } from 'vue-i18n'
import en from './locales/en.json'
import es from './locales/es.json'

export default createI18n({
  locale: 'es', // current locale
  fallbackLocale: 'en', // default locale
  messages: {
    en,
    es
  },
  legacy: false
})
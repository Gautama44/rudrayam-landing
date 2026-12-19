import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './resources/en'
import hi from './resources/hi'
import ar from './resources/ar'
import zhCN from './resources/zh-CN'
import ja from './resources/ja'
import ko from './resources/ko'
import de from './resources/de'
import fr from './resources/fr'
import es from './resources/es'
import ptBR from './resources/pt-BR'
import {
  enabledLocaleCodes,
  getInitialLocale,
  getLocaleMetadata,
  LOCALE_STORAGE_KEY,
} from './locales'

const initialLocale = getInitialLocale()

function applyDocumentLocale(locale) {
  const metadata = getLocaleMetadata(locale)
  document.documentElement.lang = metadata.code
  document.documentElement.dir = metadata.direction
}

i18n
  .use(initReactI18next)
  .init({
    resources: { en, hi, ar, 'zh-CN': zhCN, ja, ko, de, fr, es, 'pt-BR': ptBR },
    lng: initialLocale,
    fallbackLng: 'en',
    supportedLngs: enabledLocaleCodes,
    nonExplicitSupportedLngs: false,
    interpolation: { escapeValue: false },
    returnNull: false,
    keySeparator: false,
    initImmediate: false,
  })

applyDocumentLocale(initialLocale)

i18n.on('languageChanged', (locale) => {
  const activeLocale = enabledLocaleCodes.includes(locale) ? locale : 'en'
  applyDocumentLocale(activeLocale)
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, activeLocale)
  } catch {
    // Storage can be unavailable in restricted browser contexts.
  }
})

export default i18n

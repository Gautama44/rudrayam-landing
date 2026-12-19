export const LOCALE_STORAGE_KEY = 'rudrayamx-locale'

export const localeMetadata = [
  { code: 'en', nativeName: 'English', direction: 'ltr', enabled: true },
  { code: 'hi', nativeName: 'हिन्दी', direction: 'ltr', enabled: true },
  { code: 'ar', nativeName: 'العربية', direction: 'rtl', enabled: true },
  { code: 'zh-CN', nativeName: '简体中文', direction: 'ltr', enabled: true },
  { code: 'ja', nativeName: '日本語', direction: 'ltr', enabled: true },
  { code: 'ko', nativeName: '한국어', direction: 'ltr', enabled: true },
  { code: 'de', nativeName: 'Deutsch', direction: 'ltr', enabled: true },
  { code: 'fr', nativeName: 'Français', direction: 'ltr', enabled: true },
  { code: 'es', nativeName: 'Español', direction: 'ltr', enabled: true },
  { code: 'pt-BR', nativeName: 'Português — Brasil', direction: 'ltr', enabled: true },
]

export const enabledLocaleCodes = localeMetadata.filter((locale) => locale.enabled).map((locale) => locale.code)

export function getLocaleMetadata(locale) {
  return localeMetadata.find((entry) => entry.code === locale) || localeMetadata[0]
}

export function getInitialLocale() {
  try {
    const savedLocale = window.localStorage.getItem(LOCALE_STORAGE_KEY)
    return enabledLocaleCodes.includes(savedLocale) ? savedLocale : 'en'
  } catch {
    return 'en'
  }
}

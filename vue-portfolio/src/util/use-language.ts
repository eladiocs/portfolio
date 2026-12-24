import { computed, inject } from 'vue'
import { languageKey } from '@/model/language'

export function useLanguage() {
  const language = inject(languageKey)

  if (!language) {
    throw new Error('The language provider is missing.')
  }

  return {
    language,
    isEnglish: computed(() => language.value === 'en'),
  }
}

import type { InjectionKey, Ref } from 'vue'

export type Language = 'es' | 'en'

export const languageKey: InjectionKey<Ref<Language>> = Symbol('language')

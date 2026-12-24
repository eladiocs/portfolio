<script setup lang="ts">
import { inject } from 'vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import { languageKey } from '@/model/language'

const language = inject(languageKey)

if (!language) {
  throw new Error('The language provider is missing.')
}
</script>

<template>
  <div class="flex flex-1 gap-x-4 self-stretch lg:gap-x-6 bg-amber-200 h-16 pl-6">
    <div class="relative flex flex-1 justify-between items-center">
      <Breadcrumb />
    </div>

    <div class="flex items-center gap-x-4 lg:gap-x-6">
      <div class="flex gap-2" role="group" :aria-label="language === 'en' ? 'Select language' : 'Seleccionar idioma'">
        <button
          type="button"
          class="rounded-md border px-3 py-1.5 text-sm transition"
          :class="language === 'es' ? 'border-sky-950 bg-sky-950 text-white' : 'border-amber-400 text-sky-950 hover:bg-amber-300'"
          :aria-pressed="language === 'es'"
          :aria-label="language === 'en' ? 'Switch to Spanish' : 'Cambiar idioma a español'"
          @click="language = 'es'"
        >
          <svg aria-hidden="true" viewBox="0 0 30 20" class="inline-block h-5 w-5 rounded-sm align-middle">
            <rect width="30" height="20" fill="#AA151B" />
            <rect y="5" width="30" height="10" fill="#F1BF00" />
          </svg>
          <span class="ml-1">ES</span>
        </button>
        <button
          type="button"
          class="rounded-md border px-3 py-1.5 text-sm transition"
          :class="language === 'en' ? 'border-sky-950 bg-sky-950 text-white' : 'border-amber-400 text-sky-950 hover:bg-amber-300'"
          :aria-pressed="language === 'en'"
          :aria-label="language === 'en' ? 'Change language to English' : 'Cambiar idioma a inglés'"
          @click="language = 'en'"
        >
          <svg aria-hidden="true" viewBox="0 0 30 20" class="inline-block h-5 w-5 rounded-sm align-middle">
            <rect width="30" height="20" fill="#012169" />
            <path d="M0 0 30 20M30 0 0 20" stroke="#FFFFFF" stroke-width="4" />
            <path d="M0 0 30 20M30 0 0 20" stroke="#C8102E" stroke-width="2" />
            <path d="M15 0v20M0 10h30" stroke="#FFFFFF" stroke-width="6" />
            <path d="M15 0v20M0 10h30" stroke="#C8102E" stroke-width="2" />
          </svg>
          <span class="ml-1">EN</span>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Add component CSS here */
</style>

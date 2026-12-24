<script setup lang="ts">
import { computed, inject } from 'vue'
import { useRoute } from 'vue-router'
import { languageKey } from '@/model/language'

import { ChevronRightIcon, HomeIcon } from '@heroicons/vue/20/solid'

const route = useRoute()
const language = inject(languageKey)

if (!language) {
  throw new Error('The language provider is missing.')
}

const isEnglish = computed(() => language.value === 'en')
const routeDisplayNames = computed<Record<string, string>>(() => isEnglish.value
  ? {
      collapses: 'Collapsible panels',
      'color-selector': 'Color selector',
      'rich-editor': 'Rich text editor',
      table: 'Filtered table',
      forms: 'Forms',
      'file-input': 'File uploader',
      'drop-search-add': 'Searchable dropdown',
      calendar: 'Calendar',
      history: 'Status history',
    }
  : {
      collapses: 'Tipos de colapsables',
      'color-selector': 'Selector de color',
      'rich-editor': 'Editor de texto enriquecido',
      table: 'Tabla con filtrado',
      forms: 'Formularios',
      'file-input': 'Cargador de archivos',
      'drop-search-add': 'Desplegable con búsqueda y añadido',
      calendar: 'Calendario',
      history: 'Histórico de estados',
    })

const crumbs = computed(() => {    
    const fullPath: string = route.fullPath
    const paths = fullPath == '' || fullPath == '/' ? ['/'] : fullPath.split('/')
    const items = paths.filter((path) => { return path != '' && path != '/'}).map((path) => {
      return { displayName: routeDisplayNames.value[path] , href: '/' + path, current: route.path == '/' + path }
    })
    return items
})
</script>

<template>
    <nav class="flex" :aria-label="isEnglish ? 'Breadcrumb' : 'Ruta de navegación'">
    <ol role="list" class="flex items-center space-x-4">
      <li>
        <div>
          <router-link to="/" class="text-sky-950">
            <HomeIcon class="h-5 w-5 flex-shrink-0" aria-hidden="true" />
            <span class="sr-only">{{ isEnglish ? 'Home' : 'Inicio' }}</span>
          </router-link>
        </div>
      </li>
      <li v-for="(crumb, index) in crumbs" :key="crumb.displayName">
        <div class="flex items-center">
          <ChevronRightIcon class="h-5 w-5 flex-shrink-0 text-sky-950" aria-hidden="true" />
          <router-link :id="index === crumbs.length - 1 ? 'currentCrumb' : 'crumb' + index" :to="crumb.href" class="ml-4 font-semibold text-sky-950 lg:text-lg" :aria-current="crumb.current ? 'page' : undefined">
            {{ crumb.displayName }}
          </router-link>
        </div>
      </li>
    </ol>
  </nav>
</template>
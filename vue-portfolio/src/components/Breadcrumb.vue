<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import { ChevronRightIcon, HomeIcon } from '@heroicons/vue/20/solid'

const route = useRoute()

const routeDisplayNames = computed(() => {  
  return {
    "collapses": "Tipos de colapsables",
    "color-selector": "Selector de color",
    "rich-editor": "Editor de texto enriquecido",
    "table": "Tabla con filtrado",
    "forms": "Formularios",
    "file-input": "Cargador de archivos",
    "drop-search-add": "Desplegable con búsqueda y añadido",
    "calendar": "Calendario",
    "history": "Histórico de estados y fechas"
  } as Record<string, string>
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
    <nav class="flex" aria-label="Breadcrumb">
    <ol role="list" class="flex items-center space-x-4">
      <li>
        <div>
          <router-link to="/" class="text-sky-950">
            <HomeIcon class="h-5 w-5 flex-shrink-0" aria-hidden="true" />
            <span class="sr-only">Inicio</span>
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
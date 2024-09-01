<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import CollapseMenu from '@/components/CollapseMenu.vue'

import {  
  Cog6ToothIcon,
  HomeIcon,
  UsersIcon,
  UserGroupIcon,
  EyeIcon,
  AcademicCapIcon,
  BuildingLibraryIcon,
  RectangleGroupIcon,
  BriefcaseIcon,
  DocumentTextIcon,
  DocumentCurrencyEuroIcon
} from '@heroicons/vue/24/outline'


const navigation = computed(() => [
  {
    name: 'COMPONENTES BÁSICOS',
    children: [
      { name: 'Colapsables', href: '/collapses', icon: UsersIcon, visible: true },
      { name: 'Selector de color', href: '/color-selector', icon: UserGroupIcon, visible: true },
      { name: 'Calendario', href: '/calendar', icon: UserGroupIcon, visible: true },

    ],
    visible: true
  },
  {
    name: 'COMPONENTES AVANZADOS',
    children: [
      { name: 'Histórico', href: '/history', icon: UserGroupIcon, visible: true },
      { name: 'Rich editor', href: '/rich editor', icon: UserGroupIcon, visible: true },
      { name: 'Tabla', href: '/table', icon: EyeIcon, visible: true },
    ],
    visible: true
  },
  {
    name: 'PANELES',
    children: [
      { name: 'Panel lateral', href: '/side-panel', icon: BuildingLibraryIcon, visible: true },
      { name: 'Diálogo de confirmación', href: '/confirm-dialog', icon: AcademicCapIcon, visible: true},
      { name: 'Wizard', href: '/wizard', icon: RectangleGroupIcon, visible: true},
    ],
    visible: true
  }
])

</script>

<template>
    <div class="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
      <!-- Sidebar component, swap this element with another sidebar if you like -->
      <div class="flex grow flex-col gap-y-5 bg-blue-950 pb-4 h-full">
        <nav class="flex flex-1 flex-col pl-6 overflow-y-auto overflow-x-hidden" aria-label="Navigation">
          <div class="py-6">
            <RouterLink to="/" class="group -mx-2 flex gap-x-3 rounded-l-md p-2 text-sm font-semibold leading-6 text-gray-100 hover:font-bold">
              <HomeIcon class="h-6 w-6 shrink-0" aria-hidden="true" />Inicio
            </RouterLink>
          </div>
          <ul role="list" class="flex flex-1 flex-col gap-y-7"> 
            <template v-for="item in navigation" :key="item.name">
              <li v-if="item.visible">
                <CollapseMenu :title="item.name" :defaultOpen="true">
                  <ul role="list" class="-mx-2 mt-2 space-y-1">
                    <template v-for="child in item.children" :key="child.name">
                      <li v-if="child.visible" :key="child.name">                
                        <RouterLink :to="child.href" class="text-gray-100 group flex gap-x-3 rounded-l-md p-2 text-sm leading-6 font-semibold hover:font-bold">
                          <component :is="child.icon" class="h-6 w-6 shrink-0" aria-hidden="true" />
                          <span class="truncate">{{ child.name }}</span>
                        </RouterLink>
                      </li>
                    </template>
                  </ul>
                </CollapseMenu>
              </li>
            </template>
          </ul>
        </nav>
      </div>
    </div>
</template>

<style scoped>
.router-link-active,
.router-link-exact-active {
  @apply bg-gray-100 text-gray-800;
}

.router-link-active:hover,
.router-link-exact-active:hover {
  @apply bg-gray-100 text-gray-800;
}
</style>


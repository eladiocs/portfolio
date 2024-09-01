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
    name: 'INICIO',
    children: [
      { name: 'Inicio', href: '/', icon: HomeIcon, visible: true },
    ],
    visible: true
  },
  {
    name: 'COMPONENTES BÁSICOS',
    children: [
      { name: 'Collapses', href: '/collapse', icon: UsersIcon, visible: true },
      { name: 'Grupos de Usuarios / Roles', href: '/groups', icon: UserGroupIcon, visible: true },
    ],
    visible: true
  },
  {
    name: 'PROFESIONALES',
    children: [
      { name: 'Todos', href: '/professionals', icon: UserGroupIcon, visible: true },
      { name: 'Examinadores y Team leaders', href: '/team-leaders', icon: AcademicCapIcon, visible: true },
      { name: 'Vigilantes y supervisores', href: '/supervisors', icon: EyeIcon, visible: true },
    ],
    visible: true
  },
  {
    name: 'COLEGIOS Y FUNDACIONES',
    children: [
      { name: 'Colegios', href: '/schools', icon: BuildingLibraryIcon, visible: true },
      { name: 'Mis exámenes', href: '/own-exams', icon: AcademicCapIcon, visible: true},
      { name: 'Agrupaciones', href: '/groupings', icon: RectangleGroupIcon, visible: true},
    ],
    visible: true
  },
  {
    name: 'ADMINISTRACIÓN',
    children: [
      { name: 'Facturas proforma a Colegios', href: '/school-proformas', icon: DocumentTextIcon, visible: true },
      { name: 'Facturas a Colegios', href: '/school-invoices', icon: DocumentCurrencyEuroIcon, visible: true },
      { name: 'Costes de Profesionales', href: '/professional-costs', icon: BriefcaseIcon, visible: true },
      { name: 'Facturas a Profesionales', href: '/professional-invoices', icon: DocumentCurrencyEuroIcon, visible: true },
    ],
    visible: true
  },

])

</script>

<template>
    <div class="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
      <!-- Sidebar component, swap this element with another sidebar if you like -->
      <div class="flex grow flex-col gap-y-5 bg-gray-800 pb-4 h-full">
        <div class="flex h-4 shrink-0 items-center pl-6"></div>
        <nav class="flex flex-1 flex-col pl-6 overflow-y-auto overflow-x-hidden" aria-label="Navigation">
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


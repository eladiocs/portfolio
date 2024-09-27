<script setup lang="ts">
import { ref } from 'vue'
import { RouterView } from 'vue-router'
import SideBar from './components/SideBar.vue'
import TopBar from './components/TopBar.vue'
import {
  Bars3Icon,
} from '@heroicons/vue/24/outline'

const sidebarOpen = ref(false)

function openSidebar() {
  sidebarOpen.value = true
}

</script>

<template>
    <!-- Sidebar -->
    <SideBar v-model="sidebarOpen"/>
    <div class="lg:pl-72 h-full">
      <div class="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 bg-amber-200 px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
        <button type="button" class="-m-2.5 p-2.5 text-sky-950 lg:hidden" @click="openSidebar">
          <span class="sr-only">Abrir lateral</span>
          <Bars3Icon class="h-6 w-6" aria-hidden="true" />
        </button>
        <!-- Top bar -->
        <TopBar />
      </div>
      <!-- Main content -->
      <main class="py-6">
        <div class="px-4 sm:px-6 lg:px-8 text-gray-900">
          <div class="px-4 py-2 sm:px-4">
            <RouterView />
          </div> 
        </div>
      </main>
    </div>
  </template>

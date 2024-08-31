<script setup lang="ts">
import { ref } from 'vue'
import { RouterView } from 'vue-router'

import SideBar from './components/SideBar.vue'

</script>

<template>

  <div>
    <!-- Sidebar -->
    <SideBar/>
    <!-- Main content -->
    <main class="py-10">
      <div class="px-4 sm:px-6 lg:px-8 text-gray-900">
        <div class="px-4 py-2 sm:px-4">
          <RouterView />
        </div> 
      </div>
    </main>

  </div>

  </template>

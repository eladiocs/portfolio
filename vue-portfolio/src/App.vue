<script setup lang="ts">
import { ref } from 'vue'
import { RouterView } from 'vue-router'
import SideBar from './components/SideBar.vue'
import TopBar from './components/TopBar.vue'


</script>

<template>
    <!-- Sidebar -->
    <SideBar/>
    <div class="lg:pl-72">
      <!-- Top bar -->
      <TopBar />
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

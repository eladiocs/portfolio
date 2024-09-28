<script setup lang="ts">
import Breadcrumb from '@/components/Breadcrumb.vue'
import fotocv from '@/assets/fotocv.jpg'
import { useRoute } from 'vue-router'

const route = useRoute();
</script>

<template>
  <div class="flex flex-1 gap-x-4 self-stretch lg:gap-x-6 bg-amber-200 h-16 pl-6">
    <div class="relative flex flex-1 justify-between items-center">      
      <Breadcrumb />
      <img v-show="route.path ==='/'" :src="fotocv" alt="Foto" class="rounded-full w-12 h-12">
    </div>        

    <div class="flex items-center gap-x-4 lg:gap-x-6">
    </div>
  </div>
</template>

<style scoped>
/* Add component CSS here */
</style>

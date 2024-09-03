<script setup lang="ts">
import { ref } from 'vue';
import ColorSelector from '../components/ColorSelector.vue'
import type { Color } from '@/model/color'

const returnedColor = ref<Color>({ name: 'amber', color:'bg-slate-100', textColor:'text-black' })

</script>

<template>
  <div class="grid grid-cols-3">
    <div class="flex h-[8rem]">
      <div class="flex items-center text-center justify-center rounded-l-[1rem] px-6 py-2 w-[8rem] border border-gray-800" 
        :class="returnedColor.color ? [returnedColor.color, returnedColor.textColor] : 'bg-gray-200 text-gray-900'">
        <p class="overflow-hidden max-h-[5rem]">BADGE</p>
      </div>
      <div class="flex-1 bg-white border-r border-y border-gray-800 rounded-r-[1rem] px-6 py-3 overflow-hidden">
        <div class="h-full flex flex-col justify-center">
          <div class="px-2 py-1 overflow-auto">
            <p class="font-semibold mb-1">Título de la placa</p>
            <p class="text-sm">Descripción detallada de la placa.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
  <ColorSelector v-model="returnedColor" class="mt-10 w-[15rem]"/>
</template>

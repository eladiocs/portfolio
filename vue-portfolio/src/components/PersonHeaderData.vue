<script setup lang="ts">
import type { PropType } from 'vue';
import { ref, computed } from 'vue'
import type { Person } from '@/model/person'

const props = defineProps({
  modelValue: {
    type: Object as PropType<Person>,
    required: true,
    default: () => ({})
  },
})

const emit = defineEmits(['update:modelValue'])

const person = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})
</script>

<template>
  <div class="flex items-center mt-4">
    <div class="mr-4 flex-shrink-0">      
      <span class="inline-block h-20 w-20 overflow-hidden rounded-full bg-gray-100">
        <svg class="h-full w-full text-gray-300" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      </span>
    </div>
    <div>
      <h4 class="text-lg font-semibold uppercase">{{ person.name }}</h4>
      <p class="mt-1 text-sm font-regular text-gray-900">{{ person.email }}</p>
    </div>
  </div>
</template>
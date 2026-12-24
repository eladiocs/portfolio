<script setup lang="ts">

import { TransitionRoot, TransitionChild } from '@headlessui/vue'
import { XMarkIcon } from '@heroicons/vue/20/solid'
import { ref, watch } from 'vue'
import type { Component } from 'vue';
import type { PropType } from 'vue';
import { useLanguage } from '@/util/use-language'

const props = defineProps({
  modelValue: {
    type: Object,
    required: false,
    default: undefined
  },
  title: {
    type: String,
    required: false
  },
  description: {
    type: String,
    required: false
  },
  headerComponent: {
    type: Object as PropType<Component>,
    required: false,
    default: undefined
  },
  visible: {
    type: Boolean,
    required: true
  },
  updateVisible: {
    type: Boolean,
    required: false,
    default: true
  },
})
const emit = defineEmits(['update:modelValue', 'update:visible', 'onClose'])
const { isEnglish } = useLanguage()

const forwardedModelValue = ref<Object | null | undefined>(props.modelValue)

watch(() => props.modelValue, (newVal, oldVal) => {
  forwardedModelValue.value = newVal
})

function close() {
  if(props.updateVisible) {
    emit('update:visible', false)
  }
  emit('onClose')
}

function isValidString(str: string | undefined | null): boolean {  
  if (str !== undefined && str !== null) {    
    return str.trim() !== '';
  }
  return false;
}

</script>

<template>
  <Teleport to="body">  
    <div> <!-- v-if="modelValue" remove to view transitions -->
      <TransitionRoot as="Component" :show="visible">
        <TransitionChild                    
          enter="transition-opacity ease-linear duration-75"
          enter-from="opacity-0"
          enter-to="opacity-100"
          leave="transition-opacity ease-linear duration-75"
          leave-from="opacity-100"
          leave-to="opacity-0">

        <div class="panel">

          <div class="overflow-hidden">
            <div class="px-4 py-2 sm:px-6"> 
              <div class="-ml-4 -mt-2 flex flex-wrap items-top justify-between sm:flex-nowrap">
                <div class="ml-4 flex-1">
                  <h3 class="text-xl font-semibold leading-6 text-gray-900">{{ title }}</h3>
                  <small v-if="description">{{ description }}</small>
                  <component v-if="headerComponent" :is="headerComponent" v-model="forwardedModelValue" ></component>
                </div>
                <div class="absolute right-6 top-3 hidden pr-4 pt-4 sm:block">
                  <button type="button" class="p-1.5" :aria-label="isEnglish ? 'Close panel' : 'Cerrar panel'" @click="close">
                    <XMarkIcon class="h-8 w-8" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div class="px-4">
              <slot></slot>
            </div>
          </div>          
        </div>

        </TransitionChild>
      </TransitionRoot>
    </div> 
  </Teleport> 
</template>

<style scoped>
.panel {
  @apply fixed overflow-y-auto inset-y-0 right-0 bg-gray-100 z-40 h-screen w-screen lg:w-3/5 mx-auto sm:px-6 sm:py-6 lg:px-8 lg:py-6 shadow-[-10px_0_5px_rgba(0,0,0,0.3)];
}
</style>


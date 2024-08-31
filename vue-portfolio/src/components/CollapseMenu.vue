<script setup lang="ts">
import {
    Disclosure,
    DisclosureButton,
    DisclosurePanel,
  } from '@headlessui/vue'

import { 
    ChevronRightIcon
 } from '@heroicons/vue/20/solid'

const props = defineProps({
  title: {
    type: String,
    required: true,
    default: () => ('')
  },
  defaultOpen: {
    type: Boolean,
    required: true,
    default: () => false
  }
})

</script>

<template>
    <div>
        <Disclosure v-slot="{ open }" :defaultOpen="defaultOpen">
          <div class="flex items-center" >
            <DisclosureButton class="flex w-full items-center text-left text-sm">
                <div>
                  <span class="text-xs leading-6 text-gray-100">{{ title }}</span>
                </div>
                <div class="flex items-center ml-1">
                  <ChevronRightIcon class="h-5 w-5 text-gray-100" :class="{ 'transform rotate-90': open}"/>
                </div>
            </DisclosureButton>
          </div>
            <transition
            enter-active-class="transition duration-300 ease-out"
            enter-from-class="transform scale-95 opacity-0"
            enter-to-class="transform scale-100 opacity-100"
            leave-active-class="transition duration-200 ease-out"
            leave-from-class="transform scale-100 opacity-100"
            leave-to-class="transform scale-95 opacity-0"
            >
                <DisclosurePanel class="text-sm text-gray-900">
                    <slot></slot>
                </DisclosurePanel>
            </transition>
        </Disclosure>
    </div>
</template>
<script setup lang="ts">
import {
    Disclosure,
    DisclosureButton,
    DisclosurePanel,
  } from '@headlessui/vue'

import { 
    ChevronRightIcon
 } from '@heroicons/vue/20/solid'

defineProps({
  title: {
    type: String,
    required: false,
    default: () => ('')
  },
  subtitle: {
    type: String,
    required: false,
    default: () => ('')
  },
  editable: {
    type: Boolean,
    required: false,
    default: () => false
  },
  defaultOpen: {
    type: Boolean,
    required: false,
    default: () => false
  },
  titleClass: {
    type: String,
    required: false,
    default: () => ('text-base font-semibold')
  },
  padding: {
    type: String,
    required: false,
    default: () => ('px-4 py-4')
  },
})

</script>

<template>
    <div class="border border-solid border-gray-300 rounded-2xl my-4">
        <Disclosure v-slot="{ open }" :defaultOpen="defaultOpen">
          <div class="flex items-center justify-between" >
            <slot name="header" v-if="editable"></slot>
            <DisclosureButton
                class="flex w-full items-center justify-between text-left text-sm" :class="padding">
                <div>
                  <span v-if="title" :class="titleClass" class="leading-6 text-gray-900">{{ title }}</span>
                  <slot v-else name="title"></slot>
                </div>
                <div class="flex items-center">
                  <ChevronRightIcon 
                  class="h-8 w-8 text-gray-300"
                  :class="{ 'transform rotate-90': open}"/>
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
                    <p v-if="subtitle" class="px-4">{{ subtitle }}</p>
                    <slot name="body"></slot>
                </DisclosurePanel>
            </transition>
        </Disclosure>
    </div>
</template>

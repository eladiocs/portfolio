<script setup lang="ts">
import { ref, computed } from 'vue';
import { Switch } from '@headlessui/vue'
import {
    Disclosure,
    DisclosureButton,
    DisclosurePanel,
  } from '@headlessui/vue'

import { 
    ChevronRightIcon
 } from '@heroicons/vue/20/solid'

 import {
    CheckCircleIcon,
    ExclamationTriangleIcon,
    ExclamationCircleIcon
 } from '@heroicons/vue/24/outline'

const props = defineProps({
  title: {
    type: String,
    required: true,
    default: () => ('')
  },
  subtitle: {
    type: String,
    required: false,
    default: () => ('')
  },
  editable: {
    type: Boolean,
    required: true,
    default: () => false
  },
  type: {
    type: String,
    required: false,
    default: () => 'success'
  },
  enabled: {
    type: Boolean,
    required: false,
    default: () => false
  },
  disabled: {
    type: Boolean,
    default: () => false
  }
})

const emit = defineEmits(['update:enabled', 'onSwitchChange'])

const isEnabled = computed({
  get: () => props.enabled,
  set: (value) => { emit('update:enabled', value); emit('onSwitchChange', value) }
})

const collapseType = ref([
  {name: 'success', icon: CheckCircleIcon, iconColor: 'text-lime-900', textColor:'text-gray-900', bgColor: 'bg-lime-200'}, 
  {name: 'warning', icon: ExclamationTriangleIcon, iconColor: 'text-yellow-400', textColor:'text-gray-900', bgColor: 'bg-yellow-200'}
])

</script>

<template>
    <div class="border border-solid border-gray-300 rounded-2xl my-4">
        <Disclosure v-slot="{ open }" defaultOpen>
          <div class="flex items-center justify-between" >
            <template v-for="(item, index) in collapseType" :key="index">
              <div v-if="item.name === type" class="px-4 py-5 border-r border-gray-300" :class="[!open || !isEnabled ? 'rounded-l-2xl': 'border-b border-gray-300 rounded-tl-2xl rounded-br-2xl', isEnabled ? item.bgColor : 'bg-gray-200']">
                <div v-if="isEnabled">
                  <component v-bind:is="item.icon" class="h-6 w-6" :class="item.iconColor" aria-hidden="true"></component>
                </div>
                <div v-else>
                  <ExclamationCircleIcon class="h-6 w-6 text-gray-400" aria-hidden="true"/>
                </div>
              </div>
            </template>
            <slot name="header" v-if="editable"></slot>
            <DisclosureButton :disabled=!isEnabled
                class="flex w-full items-center justify-between px-4 py-4 text-left text-sm">
                <div>
                  <template v-for="(item, index) in collapseType" :key="index">
                    <span v-if="item.name === type" class="text-base font-semibold leading-6" :class="isEnabled ? item.textColor : 'text-gray-300'"> {{ title }}</span>
                  </template>
                </div>
                <div class="flex items-center">
                  <Switch v-model="isEnabled" :disabled="disabled" class="group relative inline-flex h-5 w-10 flex-shrink-0 cursor-pointer items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-transparent focus:ring-offset-2 mr-2">
                    <span aria-hidden="true" class="pointer-events-none absolute h-full w-full rounded-md bg-white" />
                    <span aria-hidden="true" :class="[isEnabled ? 'bg-green-500' : 'bg-gray-200', 'pointer-events-none absolute mx-auto h-4 w-9 rounded-full transition-colors duration-200 ease-in-out']" />
                    <span aria-hidden="true" :class="[isEnabled ? 'translate-x-5' : 'translate-x-0', disabled ? 'bg-gray-200 border-gray-400' : 'bg-white border-gray-200', 'pointer-events-none absolute left-0 inline-block h-5 w-5 transform rounded-full border shadow ring-0 transition-transform duration-200 ease-in-out']" />
                  </Switch>
                  <ChevronRightIcon 
                  class="h-8 w-8 text-gray-300"
                  :class="{ 'transform rotate-90': open && isEnabled}"/>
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
              <DisclosurePanel v-show="isEnabled" class="text-sm text-gray-900">
                  <p v-if="subtitle" class="px-4">{{ subtitle }}</p>
                  <slot name="body"></slot>
              </DisclosurePanel>
            </transition>
        </Disclosure>
    </div>
</template>

<style scoped>

</style>
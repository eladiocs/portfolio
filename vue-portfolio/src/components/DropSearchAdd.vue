<script setup lang="ts">
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/vue'
import { PlusIcon } from '@heroicons/vue/24/outline'
import { MagnifyingGlassIcon } from '@heroicons/vue/20/solid'
import { useLanguage } from '@/util/use-language'

const props = defineProps(['searchItems'])
const { isEnglish } = useLanguage()

defineEmits(['onSearchChange', 'onSelectItem'])


</script>

<template>
<Menu as="div" class="relative inline-block text-left">
    <div>
      <MenuButton>
        <slot></slot>
      </MenuButton>
    </div>

    <transition enter-active-class="transition ease-out duration-100" enter-from-class="transform opacity-0 scale-95" enter-to-class="transform opacity-100 scale-100" leave-active-class="transition ease-in duration-75" leave-from-class="transform opacity-100 scale-100" leave-to-class="transform opacity-0 scale-95">
        <MenuItems class="absolute right-0 z-10 mt-2 w-80 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
          <div class="px-4 py-3">
            <form class="h-full relative">        
              <label for="search-field" class="sr-only">{{ isEnglish ? 'Search' : 'Buscar' }}</label>
              <MagnifyingGlassIcon class="pointer-events-none absolute inset-y-0 left-0 h-full w-4" aria-hidden="true" />
              <input id="search-field" class="block h-full w-full border-0 py-0 pl-8 pr-0 focus:ring-0 sm:text-sm" 
                type="search" name="search" @input="$emit('onSearchChange', ($event.target as HTMLInputElement).value)" />
            </form>       
          </div>
          <div class="max-h-80 overflow-auto">
            <div class="py-1" v-for="(item, index) in searchItems" :key="index">
              <MenuItem v-slot="{ active }">
                <a href="#" class="justify-between" :class="[active ? 'bg-gray-100 text-gray-900' : 'text-gray-700', 'group flex items-center px-4 py-2 text-sm']" @click="$emit('onSelectItem', item)">
                  <div>{{ item.name }}</div>
                  <PlusIcon class="h-5 w-5"/>
                </a>
              </MenuItem>
            </div>
          </div>
      </MenuItems>
    </transition>
  </Menu>
</template>
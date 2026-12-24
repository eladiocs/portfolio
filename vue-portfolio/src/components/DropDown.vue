<script setup lang="ts">
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/vue'

defineProps(['object', 'dropdownMenuItems', 'title'])

</script>

<template>
<Menu as="div" class="relative inline-block text-left">
    <div>
      <MenuButton :aria-label="title">
        <slot></slot>
      </MenuButton>
    </div>

    <transition enter-active-class="transition ease-out duration-100" enter-from-class="transform opacity-0 scale-95" enter-to-class="transform opacity-100 scale-100" leave-active-class="transition ease-in duration-75" leave-from-class="transform opacity-100 scale-100" leave-to-class="transform opacity-0 scale-95">
      <MenuItems class="absolute right-0 z-10 mt-2 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
        <div v-for="item in dropdownMenuItems" :key="item.name">
          <MenuItem  v-slot="{ active }">
            <a href="#" class="justify-between" :class="[active ? 'bg-gray-100 text-gray-900' : 'text-gray-700', 'group flex items-center px-4 py-2 text-sm']" @click="$emit(item.action, object)">
              <div class="w-[5rem] overflow-x-hidden mr-2">{{ item.name }}</div>
              <div class="w-5"><component v-bind:is="item.icon" class="h-5 w-5 text-gray-400 group-hover:text-gray-500" aria-hidden="true"></component></div>
            </a>
          </MenuItem>
        </div>
      </MenuItems>
    </transition>
  </Menu>
</template>
<script setup lang="ts">
import type { PropType } from 'vue';
import type { FieldFilter } from '@/model/field-filter'
import { computed } from 'vue'
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/vue'
import { TableCellsIcon } from '@heroicons/vue/20/solid'
import { Switch } from '@headlessui/vue'
import { useLanguage } from '@/util/use-language'

const { isEnglish } = useLanguage()

const props = defineProps({
  modelValue: {
    type: Array as PropType<Array<FieldFilter>>,
    required: true
  },
})

const emit = defineEmits(['update:modelValue'])

const fields = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

function OnFieldClick(event: Event, field: FieldFilter) {
  event.preventDefault()
  field.selected = !field.selected
}

</script>

<template>
  <Menu as="div" class="relative inline-block text-left">
    <div>
      <MenuButton class="flex items-center">
        <button type="button" :aria-label="isEnglish ? 'Choose visible columns' : 'Seleccionar columnas visibles'" class="block rounded-md bg-sky-950 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-sky-700">
          <TableCellsIcon class="h-5 w-5" />
        </button>
      </MenuButton>
    </div>

    <transition enter-active-class="transition ease-out duration-100" enter-from-class="transform opacity-0 scale-95" enter-to-class="transform opacity-100 scale-100" leave-active-class="transition ease-in duration-75" leave-from-class="transform opacity-100 scale-100" leave-to-class="transform opacity-0 scale-95">
      <MenuItems class="absolute right-0 z-10 mt-2 w-72 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
        <div class="px-4 py-3 bg-gray-100">
          <p class="text-sm font-medium text-gray-900">{{ isEnglish ? 'Select the fields to display' : 'Selecciona los campos a mostrar' }}</p>
        </div>
        <div class="py-1">
          <MenuItem v-for="(field, index) in fields" :key="index" v-slot="{ active }">
            <li :class="[active ? 'bg-gray-100 text-gray-900' : 'text-gray-900', 'relative cursor-pointer select-none py-2 pl-3 pr-9 text-sm list-none']" @click="OnFieldClick($event, field)">
              <span :class="[field.selected ? 'font-semibold' : 'font-normal', 'block truncate']">{{ field.name }}</span>
              <Switch v-model="field.selected" class="absolute inset-y-2 right-0 inline-flex h-5 w-10 flex-shrink-0 cursor-pointer items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-transparent focus:ring-offset-2 mr-3">
                <span aria-hidden="true" class="pointer-events-none absolute h-full w-full rounded-md" />
                <span aria-hidden="true" :class="[field.selected ? 'bg-green-500' : 'bg-gray-200', 'pointer-events-none absolute mx-auto h-4 w-9 rounded-full transition-colors duration-200 ease-in-out']" />
                <span aria-hidden="true" :class="[field.selected ? 'translate-x-5' : 'translate-x-0', 'pointer-events-none absolute left-0 inline-block h-5 w-5 transform rounded-full border border-gray-200 bg-white shadow ring-0 transition-transform duration-200 ease-in-out']" />
              </Switch>
            </li>
          </MenuItem>
        </div>
      </MenuItems>
    </transition>
  </Menu>
</template>
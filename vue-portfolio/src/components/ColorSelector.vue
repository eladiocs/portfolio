<script setup lang="ts">
import { ref, computed } from 'vue'
import { Listbox, ListboxButton, ListboxLabel, ListboxOption, ListboxOptions } from '@headlessui/vue'
import { ChevronDownIcon } from '@heroicons/vue/20/solid'
import type { PropType } from 'vue';
import type { Color } from '@/model/color'
import { useLanguage } from '@/util/use-language'

const props = defineProps({
  modelValue: {
    type: Object as PropType<Color>,
    required: true,
    default: () => ({})
  },
})
const { isEnglish } = useLanguage()

const colors = [
  { name: 'black', color:'bg-black', textColor:'text-white' },

  { name: 'white', color:'bg-white', textColor:'text-black' },

  { name: 'slate-50', color:'bg-slate-50', textColor:'text-black' },
  { name: 'slate-100', color:'bg-slate-100', textColor:'text-black' },
  { name: 'slate-200', color:'bg-slate-200', textColor:'text-black' },
  { name: 'slate-300', color:'bg-slate-300', textColor:'text-black' },
  { name: 'slate-400', color:'bg-slate-400', textColor:'text-black' },
  { name: 'slate-500', color:'bg-slate-500', textColor:'text-white' },
  { name: 'slate-600', color:'bg-slate-600', textColor:'text-white' },
  { name: 'slate-700', color:'bg-slate-700', textColor:'text-white' },
  { name: 'slate-800', color:'bg-slate-800', textColor:'text-white' },
  { name: 'slate-900', color:'bg-slate-900', textColor:'text-white' },
  { name: 'slate-950', color:'bg-slate-950', textColor:'text-white' },

  { name: 'gray-50', color:'bg-gray-50', textColor:'text-black' },
  { name: 'gray-100', color:'bg-gray-100', textColor:'text-black' },
  { name: 'gray-200', color:'bg-gray-200', textColor:'text-black' },
  { name: 'gray-300', color:'bg-gray-300', textColor:'text-black' },
  { name: 'gray-400', color:'bg-gray-400', textColor:'text-black' },
  { name: 'gray-500', color:'bg-gray-500', textColor:'text-white' },
  { name: 'gray-600', color:'bg-gray-600', textColor:'text-white' },
  { name: 'gray-700', color:'bg-gray-700', textColor:'text-white' },
  { name: 'gray-800', color:'bg-gray-800', textColor:'text-white' },
  { name: 'gray-900', color:'bg-gray-900', textColor:'text-white' },
  { name: 'gray-950', color:'bg-gray-950', textColor:'text-white' },

  { name: 'zinc-50', color:'bg-zinc-50', textColor:'text-black' },
  { name: 'zinc-100', color:'bg-zinc-100', textColor:'text-black' },
  { name: 'zinc-200', color:'bg-zinc-200', textColor:'text-black' },
  { name: 'zinc-300', color:'bg-zinc-300', textColor:'text-black' },
  { name: 'zinc-400', color:'bg-zinc-400', textColor:'text-black' },
  { name: 'zinc-500', color:'bg-zinc-500', textColor:'text-white' },
  { name: 'zinc-600', color:'bg-zinc-600', textColor:'text-white' },
  { name: 'zinc-700', color:'bg-zinc-700', textColor:'text-white' },
  { name: 'zinc-800', color:'bg-zinc-800', textColor:'text-white' },
  { name: 'zinc-900', color:'bg-zinc-900', textColor:'text-white' },
  { name: 'zinc-950', color:'bg-zinc-950', textColor:'text-white' },

  { name: 'neutral-50', color:'bg-neutral-50', textColor:'text-black' },
  { name: 'neutral-100', color:'bg-neutral-100', textColor:'text-black' },
  { name: 'neutral-200', color:'bg-neutral-200', textColor:'text-black' },
  { name: 'neutral-300', color:'bg-neutral-300', textColor:'text-black' },
  { name: 'neutral-400', color:'bg-neutral-400', textColor:'text-black' },
  { name: 'neutral-500', color:'bg-neutral-500', textColor:'text-white' },
  { name: 'neutral-600', color:'bg-neutral-600', textColor:'text-white' },
  { name: 'neutral-700', color:'bg-neutral-700', textColor:'text-white' },
  { name: 'neutral-800', color:'bg-neutral-800', textColor:'text-white' },
  { name: 'neutral-900', color:'bg-neutral-900', textColor:'text-white' },
  { name: 'neutral-950', color:'bg-neutral-950', textColor:'text-white' },

  { name: 'stone-50', color:'bg-stone-50', textColor:'text-black' },
  { name: 'stone-100', color:'bg-stone-100', textColor:'text-black' },
  { name: 'stone-200', color:'bg-stone-200', textColor:'text-black' },
  { name: 'stone-300', color:'bg-stone-300', textColor:'text-black' },
  { name: 'stone-400', color:'bg-stone-400', textColor:'text-black' },
  { name: 'stone-500', color:'bg-stone-500', textColor:'text-white' },
  { name: 'stone-600', color:'bg-stone-600', textColor:'text-white' },
  { name: 'stone-700', color:'bg-stone-700', textColor:'text-white' },
  { name: 'stone-800', color:'bg-stone-800', textColor:'text-white' },
  { name: 'stone-900', color:'bg-stone-900', textColor:'text-white' },
  { name: 'stone-950', color:'bg-stone-950', textColor:'text-white' },

  { name: 'red-50', color:'bg-red-50', textColor:'text-black' },
  { name: 'red-100', color:'bg-red-100', textColor:'text-black' },
  { name: 'red-200', color:'bg-red-200', textColor:'text-black' },
  { name: 'red-300', color:'bg-red-300', textColor:'text-black' },
  { name: 'red-400', color:'bg-red-400', textColor:'text-black' },
  { name: 'red-500', color:'bg-red-500', textColor:'text-white' },
  { name: 'red-600', color:'bg-red-600', textColor:'text-white' },
  { name: 'red-700', color:'bg-red-700', textColor:'text-white' },
  { name: 'red-800', color:'bg-red-800', textColor:'text-white' },
  { name: 'red-900', color:'bg-red-900', textColor:'text-white' },
  { name: 'red-950', color:'bg-red-950', textColor:'text-white' },

  { name: 'orange-50', color:'bg-orange-50', textColor:'text-black' },
  { name: 'orange-100', color:'bg-orange-100', textColor:'text-black' },
  { name: 'orange-200', color:'bg-orange-200', textColor:'text-black' },
  { name: 'orange-300', color:'bg-orange-300', textColor:'text-black' },
  { name: 'orange-400', color:'bg-orange-400', textColor:'text-black' },
  { name: 'orange-500', color:'bg-orange-500', textColor:'text-white' },
  { name: 'orange-600', color:'bg-orange-600', textColor:'text-white' },
  { name: 'orange-700', color:'bg-orange-700', textColor:'text-white' },
  { name: 'orange-800', color:'bg-orange-800', textColor:'text-white' },
  { name: 'orange-900', color:'bg-orange-900', textColor:'text-white' },
  { name: 'orange-950', color:'bg-orange-950', textColor:'text-white' },

  { name: 'amber-50', color:'bg-amber-50', textColor:'text-black' },
  { name: 'amber-100', color:'bg-amber-100', textColor:'text-black' },
  { name: 'amber-200', color:'bg-amber-200', textColor:'text-black' },
  { name: 'amber-300', color:'bg-amber-300', textColor:'text-black' },
  { name: 'amber-400', color:'bg-amber-400', textColor:'text-black' },
  { name: 'amber-500', color:'bg-amber-500', textColor:'text-white' },
  { name: 'amber-600', color:'bg-amber-600', textColor:'text-white' },
  { name: 'amber-700', color:'bg-amber-700', textColor:'text-white' },
  { name: 'amber-800', color:'bg-amber-800', textColor:'text-white' },
  { name: 'amber-900', color:'bg-amber-900', textColor:'text-white' },
  { name: 'amber-950', color:'bg-amber-950', textColor:'text-white' },

  { name: 'yellow-50', color:'bg-yellow-50', textColor:'text-black' },
  { name: 'yellow-100', color:'bg-yellow-100', textColor:'text-black' },
  { name: 'yellow-200', color:'bg-yellow-200', textColor:'text-black' },
  { name: 'yellow-300', color:'bg-yellow-300', textColor:'text-black' },
  { name: 'yellow-400', color:'bg-yellow-400', textColor:'text-black' },
  { name: 'yellow-500', color:'bg-yellow-500', textColor:'text-white' },
  { name: 'yellow-600', color:'bg-yellow-600', textColor:'text-white' },
  { name: 'yellow-700', color:'bg-yellow-700', textColor:'text-white' },
  { name: 'yellow-800', color:'bg-yellow-800', textColor:'text-white' },
  { name: 'yellow-900', color:'bg-yellow-900', textColor:'text-white' },
  { name: 'yellow-950', color:'bg-yellow-950', textColor:'text-white' },

  { name: 'lime-50', color:'bg-lime-50', textColor:'text-black' },
  { name: 'lime-100', color:'bg-lime-100', textColor:'text-black' },
  { name: 'lime-200', color:'bg-lime-200', textColor:'text-black' },
  { name: 'lime-300', color:'bg-lime-300', textColor:'text-black' },
  { name: 'lime-400', color:'bg-lime-400', textColor:'text-black' },
  { name: 'lime-500', color:'bg-lime-500', textColor:'text-white' },
  { name: 'lime-600', color:'bg-lime-600', textColor:'text-white' },
  { name: 'lime-700', color:'bg-lime-700', textColor:'text-white' },
  { name: 'lime-800', color:'bg-lime-800', textColor:'text-white' },
  { name: 'lime-900', color:'bg-lime-900', textColor:'text-white' },
  { name: 'lime-950', color:'bg-lime-950', textColor:'text-white' },

  { name: 'green-50', color:'bg-green-50', textColor:'text-black' },
  { name: 'green-100', color:'bg-green-100', textColor:'text-black' },
  { name: 'green-200', color:'bg-green-200', textColor:'text-black' },
  { name: 'green-300', color:'bg-green-300', textColor:'text-black' },
  { name: 'green-400', color:'bg-green-400', textColor:'text-black' },
  { name: 'green-500', color:'bg-green-500', textColor:'text-white' },
  { name: 'green-600', color:'bg-green-600', textColor:'text-white' },
  { name: 'green-700', color:'bg-green-700', textColor:'text-white' },
  { name: 'green-800', color:'bg-green-800', textColor:'text-white' },
  { name: 'green-900', color:'bg-green-900', textColor:'text-white' },
  { name: 'green-950', color:'bg-green-950', textColor:'text-white' },

  { name: 'emerald-50', color:'bg-emerald-50', textColor:'text-black' },
  { name: 'emerald-100', color:'bg-emerald-100', textColor:'text-black' },
  { name: 'emerald-200', color:'bg-emerald-200', textColor:'text-black' },
  { name: 'emerald-300', color:'bg-emerald-300', textColor:'text-black' },
  { name: 'emerald-400', color:'bg-emerald-400', textColor:'text-black' },
  { name: 'emerald-500', color:'bg-emerald-500', textColor:'text-white' },
  { name: 'emerald-600', color:'bg-emerald-600', textColor:'text-white' },
  { name: 'emerald-700', color:'bg-emerald-700', textColor:'text-white' },
  { name: 'emerald-800', color:'bg-emerald-800', textColor:'text-white' },
  { name: 'emerald-900', color:'bg-emerald-900', textColor:'text-white' },
  { name: 'emerald-950', color:'bg-emerald-950', textColor:'text-white' },

  { name: 'teal-50', color:'bg-teal-50', textColor:'text-black' },
  { name: 'teal-100', color:'bg-teal-100', textColor:'text-black' },
  { name: 'teal-200', color:'bg-teal-200', textColor:'text-black' },
  { name: 'teal-300', color:'bg-teal-300', textColor:'text-black' },
  { name: 'teal-400', color:'bg-teal-400', textColor:'text-black' },
  { name: 'teal-500', color:'bg-teal-500', textColor:'text-white' },
  { name: 'teal-600', color:'bg-teal-600', textColor:'text-white' },
  { name: 'teal-700', color:'bg-teal-700', textColor:'text-white' },
  { name: 'teal-800', color:'bg-teal-800', textColor:'text-white' },
  { name: 'teal-900', color:'bg-teal-900', textColor:'text-white' },
  { name: 'teal-950', color:'bg-teal-950', textColor:'text-white' },

  { name: 'cyan-50', color:'bg-cyan-50', textColor:'text-black' },
  { name: 'cyan-100', color:'bg-cyan-100', textColor:'text-black' },
  { name: 'cyan-200', color:'bg-cyan-200', textColor:'text-black' },
  { name: 'cyan-300', color:'bg-cyan-300', textColor:'text-black' },
  { name: 'cyan-400', color:'bg-cyan-400', textColor:'text-black' },
  { name: 'cyan-500', color:'bg-cyan-500', textColor:'text-white' },
  { name: 'cyan-600', color:'bg-cyan-600', textColor:'text-white' },
  { name: 'cyan-700', color:'bg-cyan-700', textColor:'text-white' },
  { name: 'cyan-800', color:'bg-cyan-800', textColor:'text-white' },
  { name: 'cyan-900', color:'bg-cyan-900', textColor:'text-white' },
  { name: 'cyan-950', color:'bg-cyan-950', textColor:'text-white' },

  { name: 'sky-50', color:'bg-sky-50', textColor:'text-black' },
  { name: 'sky-100', color:'bg-sky-100', textColor:'text-black' },
  { name: 'sky-200', color:'bg-sky-200', textColor:'text-black' },
  { name: 'sky-300', color:'bg-sky-300', textColor:'text-black' },
  { name: 'sky-400', color:'bg-sky-400', textColor:'text-black' },
  { name: 'sky-500', color:'bg-sky-500', textColor:'text-white' },
  { name: 'sky-600', color:'bg-sky-600', textColor:'text-white' },
  { name: 'sky-700', color:'bg-sky-700', textColor:'text-white' },
  { name: 'sky-800', color:'bg-sky-800', textColor:'text-white' },
  { name: 'sky-900', color:'bg-sky-900', textColor:'text-white' },
  { name: 'sky-950', color:'bg-sky-950', textColor:'text-white' },

  { name: 'blue-50', color:'bg-blue-50', textColor:'text-black' },
  { name: 'blue-100', color:'bg-blue-100', textColor:'text-black' },
  { name: 'blue-200', color:'bg-blue-200', textColor:'text-black' },
  { name: 'blue-300', color:'bg-blue-300', textColor:'text-black' },
  { name: 'blue-400', color:'bg-blue-400', textColor:'text-black' },
  { name: 'blue-500', color:'bg-blue-500', textColor:'text-white' },
  { name: 'blue-600', color:'bg-blue-600', textColor:'text-white' },
  { name: 'blue-700', color:'bg-blue-700', textColor:'text-white' },
  { name: 'blue-800', color:'bg-blue-800', textColor:'text-white' },
  { name: 'blue-900', color:'bg-blue-900', textColor:'text-white' },
  { name: 'blue-950', color:'bg-blue-950', textColor:'text-white' },

  { name: 'indigo-50', color:'bg-indigo-50', textColor:'text-black' },
  { name: 'indigo-100', color:'bg-indigo-100', textColor:'text-black' },
  { name: 'indigo-200', color:'bg-indigo-200', textColor:'text-black' },
  { name: 'indigo-300', color:'bg-indigo-300', textColor:'text-black' },
  { name: 'indigo-400', color:'bg-indigo-400', textColor:'text-black' },
  { name: 'indigo-500', color:'bg-indigo-500', textColor:'text-white' },
  { name: 'indigo-600', color:'bg-indigo-600', textColor:'text-white' },
  { name: 'indigo-700', color:'bg-indigo-700', textColor:'text-white' },
  { name: 'indigo-800', color:'bg-indigo-800', textColor:'text-white' },
  { name: 'indigo-900', color:'bg-indigo-900', textColor:'text-white' },
  { name: 'indigo-950', color:'bg-indigo-950', textColor:'text-white' },

  { name: 'violet-50', color:'bg-violet-50', textColor:'text-black' },
  { name: 'violet-100', color:'bg-violet-100', textColor:'text-black' },
  { name: 'violet-200', color:'bg-violet-200', textColor:'text-black' },
  { name: 'violet-300', color:'bg-violet-300', textColor:'text-black' },
  { name: 'violet-400', color:'bg-violet-400', textColor:'text-black' },
  { name: 'violet-500', color:'bg-violet-500', textColor:'text-white' },
  { name: 'violet-600', color:'bg-violet-600', textColor:'text-white' },
  { name: 'violet-700', color:'bg-violet-700', textColor:'text-white' },
  { name: 'violet-800', color:'bg-violet-800', textColor:'text-white' },
  { name: 'violet-900', color:'bg-violet-900', textColor:'text-white' },
  { name: 'violet-950', color:'bg-violet-950', textColor:'text-white' },

  { name: 'purple-50', color:'bg-purple-50', textColor:'text-black' },
  { name: 'purple-100', color:'bg-purple-100', textColor:'text-black' },
  { name: 'purple-200', color:'bg-purple-200', textColor:'text-black' },
  { name: 'purple-300', color:'bg-purple-300', textColor:'text-black' },
  { name: 'purple-400', color:'bg-purple-400', textColor:'text-black' },
  { name: 'purple-500', color:'bg-purple-500', textColor:'text-white' },
  { name: 'purple-600', color:'bg-purple-600', textColor:'text-white' },
  { name: 'purple-700', color:'bg-purple-700', textColor:'text-white' },
  { name: 'purple-800', color:'bg-purple-800', textColor:'text-white' },
  { name: 'purple-900', color:'bg-purple-900', textColor:'text-white' },
  { name: 'purple-950', color:'bg-purple-950', textColor:'text-white' },
  
  { name: 'fuchsia-50', color:'bg-fuchsia-50', textColor:'text-black' },
  { name: 'fuchsia-100', color:'bg-fuchsia-100', textColor:'text-black' },
  { name: 'fuchsia-200', color:'bg-fuchsia-200', textColor:'text-black' },
  { name: 'fuchsia-300', color:'bg-fuchsia-300', textColor:'text-black' },
  { name: 'fuchsia-400', color:'bg-fuchsia-400', textColor:'text-black' },
  { name: 'fuchsia-500', color:'bg-fuchsia-500', textColor:'text-white' },
  { name: 'fuchsia-600', color:'bg-fuchsia-600', textColor:'text-white' },
  { name: 'fuchsia-700', color:'bg-fuchsia-700', textColor:'text-white' },
  { name: 'fuchsia-800', color:'bg-fuchsia-800', textColor:'text-white' },
  { name: 'fuchsia-900', color:'bg-fuchsia-900', textColor:'text-white' },
  { name: 'fuchsia-950', color:'bg-fuchsia-950', textColor:'text-white' },

  { name: 'pink-50', color:'bg-pink-50', textColor:'text-black' },
  { name: 'pink-100', color:'bg-pink-100', textColor:'text-black' },
  { name: 'pink-200', color:'bg-pink-200', textColor:'text-black' },
  { name: 'pink-300', color:'bg-pink-300', textColor:'text-black' },
  { name: 'pink-400', color:'bg-pink-400', textColor:'text-black' },
  { name: 'pink-500', color:'bg-pink-500', textColor:'text-white' },
  { name: 'pink-600', color:'bg-pink-600', textColor:'text-white' },
  { name: 'pink-700', color:'bg-pink-700', textColor:'text-white' },
  { name: 'pink-800', color:'bg-pink-800', textColor:'text-white' },
  { name: 'pink-900', color:'bg-pink-900', textColor:'text-white' },
  { name: 'pink-950', color:'bg-pink-950', textColor:'text-white' },

  { name: 'rose-50', color:'bg-rose-50', textColor:'text-black' },
  { name: 'rose-100', color:'bg-rose-100', textColor:'text-black' },
  { name: 'rose-200', color:'bg-rose-200', textColor:'text-black' },
  { name: 'rose-300', color:'bg-rose-300', textColor:'text-black' },
  { name: 'rose-400', color:'bg-rose-400', textColor:'text-black' },
  { name: 'rose-500', color:'bg-rose-500', textColor:'text-white' },
  { name: 'rose-600', color:'bg-rose-600', textColor:'text-white' },
  { name: 'rose-700', color:'bg-rose-700', textColor:'text-white' },
  { name: 'rose-800', color:'bg-rose-800', textColor:'text-white' },
  { name: 'rose-900', color:'bg-rose-900', textColor:'text-white' },
  { name: 'rose-950', color:'bg-rose-950', textColor:'text-white' },
]

const emit = defineEmits(['update:modelValue'])

const selected = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

</script>

<template>
  <Listbox as="div" v-model="selected">
    <ListboxLabel class="block text-base font-semibold leading-6 text-gray-900 mb-2">{{ isEnglish ? 'Select a color' : 'Seleccione un color' }}</ListboxLabel>
    <div class="relative">
      <ListboxButton :class="selected.color" class="disabled:bg-slate-50 min-h-[2.25rem] relative w-full cursor-default rounded-md text-sm sm:leading-6 text-left shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-gray-800">
        <div :class="selected.textColor" class="inline-flex items-center gap-x-1.5 rounded-l-md px-3 py-[0.375rem] shadow-sm">
          <span class="block truncate">{{ selected.name }}</span>
          <span class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
            <ChevronDownIcon :class="selected.textColor" class="h-5 w-5" aria-hidden="true" />
          </span>
        </div>
      </ListboxButton>
      <transition leave-active-class="transition ease-in duration-100" leave-from-class="opacity-100" leave-to-class="opacity-0">
        <ListboxOptions class="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md text-sm sm:text-sm">
          <ListboxOption as="template" v-for="option in colors" :key="option.name" :value="option" v-slot="{ active, selected }">
            <li :class="[option.color, option.textColor]" class="relative cursor-default select-none py-2 pl-3 pr-4">
              <span :class="[active ? 'font-semibold' : 'font-normal', 'block truncate']">{{ option.name }}</span>
            </li>
          </ListboxOption>
        </ListboxOptions>
      </transition>
    </div>
  </Listbox>
</template>
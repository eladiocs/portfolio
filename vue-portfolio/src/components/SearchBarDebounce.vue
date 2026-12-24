<script setup lang="ts">
import { MagnifyingGlassIcon } from '@heroicons/vue/20/solid'
import { ref, watch } from 'vue'
import { debounce } from 'lodash';
import { useLanguage } from '@/util/use-language'

const emit = defineEmits(['onSearchChange'])
const { isEnglish } = useLanguage()

const searchTerm = ref("")

const searchDebounced = debounce((term: string) => {
  emit('onSearchChange', term)
}, 500);

watch(searchTerm, (newValue, oldValue) => {
  searchDebounced(newValue);
});

</script>

<template>
  <div class="border-b pb-1 text-gray-900 border-gray-900">
    <form class="h-full w-full relative">        
      <label for="search-field" class="sr-only">{{ isEnglish ? 'Search' : 'Buscar' }}</label>
      <MagnifyingGlassIcon class="pointer-events-none absolute inset-y-0 left-0 h-full w-5" aria-hidden="true" />
      <input type="text" v-model="searchTerm" class="block h-full w-full border-0 py-0 pl-8 pr-0 focus:ring-0 sm:text-sm text-gray-900 border-gray-900" /> 
    </form>       
  </div>
</template>
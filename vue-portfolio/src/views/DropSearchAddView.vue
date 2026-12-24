<script setup lang="ts">
import DropSearchAdd from '../components/DropSearchAdd.vue'
import { ref, computed } from 'vue'
import DropDown from '../components/DropDown.vue'
import { useLanguage } from '@/util/use-language'

import {
  PlusIcon, TrashIcon, InformationCircleIcon, EllipsisVerticalIcon
} from '@heroicons/vue/20/solid'

const searchQuery = ref<string>("")
const { isEnglish } = useLanguage()

const regions = ref<any[]>([
  {name:'Andalucía', description: 'Andalucía es una comunidad autónoma española del sur de la península.', descriptionEn: 'Andalusia is an autonomous community in the south of the Iberian Peninsula.'},
  {name:'Madrid', description: 'La Comunidad de Madrid​ es una comunidad autónoma española situada en el interior de la península ibérica.', descriptionEn: 'The Community of Madrid is an autonomous community in the centre of the Iberian Peninsula.'},
  {name: 'Galicia', description: 'Galicia es una comunidad autónoma al noroeste de España.', descriptionEn: 'Galicia is an autonomous community in north-western Spain.'}]
)
const selectedRegions = ref<any>([])

const dropdownMenuItems = computed(() => [
  { name: isEnglish.value ? 'Remove' : 'Eliminar', icon: TrashIcon, action: 'onDeleteRegion'},
])

const searchQueryRegions = computed(() => {
  return regions.value.filter((item) => {
    const query = searchQuery.value.trim().toLowerCase()
    return item.name?.toLowerCase().includes(query)
  })
})

function onSearchChange(query: string) {
  searchQuery.value = query
}

function onDeleteRegion(regionFilter: any) {
  selectedRegions.value = selectedRegions.value.filter((item: any) => item.name !== regionFilter.name)
  regions.value.push(regionFilter)
}

function onSelectRegionFilter(regionFilter: any) {
  selectedRegions.value.push(regionFilter)
  regions.value = regions.value.filter((item: any) => item.name !== regionFilter.name)
}
</script>

<template>
  <div class="lg:w-1/2 sm:w-full">
    <div class="flex items-center justify-between">
      <div class="mr-2 mb-2">
        <h1 class="text-base font-semibold leading-6 text-gray-900 mb-2">{{ isEnglish ? 'Autonomous communities' : 'Comunidades autónomas' }}</h1>
        <p class="text-sm text-gray-700">{{ isEnglish ? 'Search for and add autonomous communities:' : 'Puede buscar y añadir comunidades autónomas:' }}</p>
      </div>
      <div>
        <DropSearchAdd :searchItems="searchQueryRegions" @onSearchChange="onSearchChange" @click="onSearchChange('')" @onSelectItem="onSelectRegionFilter">
          <button type="button" :aria-label="isEnglish ? 'Add community' : 'Añadir comunidad'" class="block rounded-md bg-sky-950 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-sky-700" @click="$emit('onOkButtonClick')">
            <PlusIcon class="h-5 w-5"/>
          </button>
        </DropSearchAdd>
      </div>
    </div>
    <div class="overflow-visible mt-4">
      <table class="min-w-full divide-y divide-gray-300">
        <thead>
          <tr>
            <th scope="col" class="w-4/12 py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900">{{ isEnglish ? 'Community' : 'CCAA' }}</th>
            <th scope="col" class="w-1/12 px-3 py-3.5 text-left text-sm font-semibold text-gray-900"></th>
            <th scope="col" class="w-7/12 px-3 py-3.5 text-left text-sm font-semibold text-gray-900">{{ isEnglish ? 'Description' : 'Descripción' }}</th>
          </tr>
        </thead>
        <tbody v-if="selectedRegions.length > 0" class="divide-y divide-gray-200">
          <tr v-for="(regionFilter, index) in selectedRegions" :key="index">
            <td class="whitespace-normal py-3 pl-4 pr-3 text-sm font-medium text-gray-900">{{ regionFilter.name }}</td>
            <td>
              <DropDown v-if="dropdownMenuItems.length > 0" :object="regionFilter" :dropdownMenuItems="dropdownMenuItems" :title="isEnglish ? 'Actions' : 'Acciones'" @onDeleteRegion="onDeleteRegion">
                <EllipsisVerticalIcon class="h-6 w-6 text-red-600 hover:text-red-800"/>
              </DropDown>
            </td>
            <td class="whitespace-normal px-3 py-4 text-sm text-gray-500">{{ isEnglish ? regionFilter.descriptionEn : regionFilter.description }}</td>
          </tr>
        </tbody>
        <tbody v-else class="divide-y divide-gray-200">
          <tr>
            <td colspan="3" class="whitespace-normal py-3 pl-4 pr-3 text-sm text-gray-900">
              <div class="rounded-md bg-blue-50 p-4">
                <div class="flex">
                  <div class="flex-shrink-0">
                    <InformationCircleIcon class="h-5 w-5 text-blue-400" aria-hidden="true" />
                  </div>
                  <div class="ml-3 flex-1 md:flex md:justify-between">
                    <p class="text-sm text-blue-700">{{ isEnglish ? 'No autonomous communities have been selected.' : 'No ha seleccionado ninguna comunidad autónoma.' }}</p>
                  </div>
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
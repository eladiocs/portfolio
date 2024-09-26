<script setup lang="ts">
import DropSearchAdd from '../components/DropSearchAdd.vue'
import { ref, computed, watch } from 'vue'
import DropDown from '../components/DropDown.vue'

import {
  PlusIcon, TrashIcon, InformationCircleIcon, EllipsisVerticalIcon
} from '@heroicons/vue/20/solid'

const searchQuery = ref<string>("")

const regions = ref<any[]>([{name:'Andalucía'}, {name:'Madrid'}, {name: 'Castilla y León'}])
const selectedRegions = ref<any>([])

const dropdownMenuItems = ref([
  { name: 'Eliminar', icon: TrashIcon, action: 'onDeleteRegion'},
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
  <div class="grid grid-cols-3">
    <div class="col-span-2">
      <div class="-ml-4 -mt-2 flex flex-wrap items-center justify-between sm:flex-nowrap">
        <div class="ml-4 mt-2">
          <h3 class="text-base font-semibold leading-6 text-gray-900">Comunidades autónomas</h3>
        </div>
        <div class="ml-4 mt-2 flex-shrink-0">
          <DropSearchAdd :searchItems="searchQueryRegions" @onSearchChange="onSearchChange" @click="onSearchChange('')" @onSelectItem="onSelectRegionFilter">
            <button type="button" class="block rounded-md bg-sky-950 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-sky-700" @click="$emit('onOkButtonClick')">
              <PlusIcon class="h-5 w-5"/>
            </button>
          </DropSearchAdd>
        </div>
      </div>
      <div class="px-4 sm:px-6 lg:px-6">
        <div class="mt-6 flow-root">
          <div class="-mx-4 -my-2 overflow-visible sm:-mx-6 lg:-mx-8">
            <div class="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
              <table v-show="selectedRegions.length > 0" class="min-w-full divide-y divide-gray-300">
                <thead>
                  <tr>
                    <th scope="col" class="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-0">Comunidad autónoma</th>
                    <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"></th>
                    <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Descripción</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-200">
                  <tr v-for="(regionFilter, index) in selectedRegions" :key="index">
                    <td class="whitespace-nowrap px-3 py-4 text-sm font-medium text-gray-900">{{ regionFilter.name }}</td>
                    <td>
                      <DropDown v-if="dropdownMenuItems.length > 0" :object="regionFilter" :dropdownMenuItems="dropdownMenuItems" title="Acciones" @onDeleteRegion="onDeleteRegion">
                        <EllipsisVerticalIcon class="h-6 w-6 text-red-600 hover:text-red-800"/>
                      </DropDown>
                    </td>
                    <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">El usuario tendrá restringido el acceso por la siguiente CCAA: {{ regionFilter.name }}</td>
                  </tr>
                </tbody>
              </table>
              <div v-show="selectedRegions.length === 0" class="rounded-md bg-blue-50 p-4">
                <div class="flex">
                  <div class="flex-shrink-0">
                    <InformationCircleIcon class="h-5 w-5 text-blue-400" aria-hidden="true" />
                  </div>
                  <div class="ml-3 flex-1 md:flex md:justify-between">
                    <p class="text-sm text-blue-700">No ha seleccionado ninguna comunidad autónoma.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
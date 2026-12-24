<script setup lang="ts">
import FieldsFilterDropDown from './FieldsFilterDropDown.vue'
import { ref, computed, watch } from 'vue'
import type { FieldFilter } from '@/model/field-filter'
import LoadingBarsList from '../components/LoadingBarsList.vue'
import SearchBarDebounce from '../components/SearchBarDebounce.vue'

import { InformationCircleIcon } from '@heroicons/vue/24/solid'
import { useLanguage } from '@/util/use-language'

const people = ref<any>([])
const loading = ref<boolean>(true)
const searchQuery = ref<string>("")
const { isEnglish } = useLanguage()

const fields = ref<FieldFilter[]> ([
  {'code': 'job', 'name': 'Profesión', 'selected': true},
  {'code': 'open', 'name': 'Busca empleo', 'selected': false},
  {'code': 'email', 'name': 'Email', 'selected': true},
  {'code': 'city', 'name': 'Ciudad', 'selected': true},
])

watch(isEnglish, (english) => {
  const fieldNames = english
    ? { job: 'Profession', open: 'Looking for work', email: 'Email', city: 'City' }
    : { job: 'Profesión', open: 'Busca empleo', email: 'Email', city: 'Ciudad' }
  fields.value = fields.value.map((field) => ({ ...field, name: fieldNames[field.code as keyof typeof fieldNames] }))
})

const selectedFields = computed(() => {
  return fields.value.filter((field) => { return field.selected }).map(field => field.code)
})

const filteredPeople = computed(() => {
  if(searchQuery.value) {
    return people.value.filter((field: any) => {
      console.log("field.name", field.name)
      return field.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    })
  } else {
    return people.value
  }
})

function onSearchChange(query: string) {
  searchQuery.value = query
  fetchData()
  console.log(searchQuery.value)
}

function fetchData() {
  setTimeout(() => {
    people.value = [
      { name: 'Miguel Vilar', open: true, job: 'Front-end Developer', email: 'miguel@example.com', city: 'Madrid' },
      { name: 'Nestor Salcedo', open: true, job: 'Carpenterer', email: 'nestor@example.com', city: 'Sevilla' },
      { name: 'Ana Ramos', open: true, job: 'Financial advisor', email: 'ana.ramos@example.com', city: 'Barcelona' },
      { name: 'Cintia Monzon', open: false, job: 'Engineer', email: 'cintia@example.com', city: 'Tarragona' },
      { name: 'Lina Colomer', open: true, job: 'Hairdresser', email: 'lina.col@example.com', city: 'Mérida' },
      { name: 'Axel Zapata', open: false, job: 'Taxi driver', email: 'zapata.walton@example.com', city: 'Badajoz' },
      { name: 'Tania Brito',open: true, job: 'Back-end Developer', email: 'brito.walton@example.com', city: 'Málaga' }
    ]
    loading.value = false
  }, 1000);
}

fetchData()

</script>

<template>
  <div class="sm:flex sm:items-center">
    <div class="sm:flex-auto">
      <h1 class="text-base font-semibold leading-6 text-gray-900">{{ isEnglish ? 'People' : 'Personas' }}</h1>
      <p class="mt-2 text-sm text-gray-700">{{ isEnglish ? 'Choose which columns to display and filter by a person’s name.' : 'Puede seleccionar las columnas que desee mostrar y filtrar por nombre de la persona.' }}</p>
    </div>
    <div class="ml-4 mt-4 flex justify-between">
      <SearchBarDebounce @onSearchChange="onSearchChange" />
      <FieldsFilterDropDown class="ml-4" v-model="fields" />
    </div>
  </div>
  <div class="px-4 py-3">
    <div class="mt-2 flow-root">
      <div class="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
        <div class="inline-block min-w-full py-2 align-middle lg:px-4">
          <div v-show="filteredPeople.length > 0">
            <table class="min-w-full divide-y divide-gray-300">
              <thead>
                <tr>
                  <th scope="col" class="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900">{{ isEnglish ? 'Name' : 'Nombre' }}</th>
                  <th scope="col" v-if="selectedFields.includes('open')" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">{{ isEnglish ? 'Looking for work' : 'Busca empleo' }}</th>
                  <th v-if="selectedFields.includes('job')" scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">{{ isEnglish ? 'Profession' : 'Profesión' }}</th>
                  <th v-if="selectedFields.includes('email')" scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Email</th>
                  <th v-if="selectedFields.includes('city')" scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">{{ isEnglish ? 'City' : 'Ciudad' }}</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr v-for="person in filteredPeople" :key="person.email">
                  <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900">{{ person.name }}</td>
                  <td v-if="selectedFields.includes('open')" class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                    <div v-if="person.open">{{ isEnglish ? 'Yes' : 'Sí' }}</div>
                    <div v-else>{{ isEnglish ? 'No' : 'No' }}</div>
                  </td>
                  <td v-if="selectedFields.includes('job')" class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.job }}</td>
                  <td v-if="selectedFields.includes('email')" class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.email }}</td>
                  <td v-if="selectedFields.includes('city')" class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.city }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div v-show="loading">
            <LoadingBarsList/>
          </div>
          <div v-show="(!filteredPeople || filteredPeople.length === 0) && !loading" class="rounded-md bg-blue-50 p-4">
            <div class="flex">
              <div class="flex-shrink-0">
                <InformationCircleIcon class="h-5 w-5 text-blue-400" aria-hidden="true" />
              </div>
              <div class="ml-3 flex-1 md:flex md:justify-between">
                <p class="text-sm text-blue-700">{{ isEnglish ? 'No people found.' : 'No se han encontrado personas.' }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
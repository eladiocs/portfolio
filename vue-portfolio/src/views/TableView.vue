<script setup lang="ts">
import FieldsFilterDropDown from './FieldsFilterDropDown.vue'
import { ref, computed } from 'vue'
import type { FieldFilter } from '@/model/field-filter'

const people = [
  { name: 'Miguel Vilar', open: true, job: 'Front-end Developer', email: 'miguel@example.com', city: 'Madrid' },
  { name: 'Nestor Salcedo', open: true, job: 'Carpenterer', email: 'nestor@example.com', city: 'Sevilla' },
  { name: 'Ana Ramos', open: true, job: 'Financial advisor', email: 'ana.ramos@example.com', city: 'Barcelona' },
  { name: 'Cintia Monzon', open: false, job: 'Engineer', email: 'cintia@example.com', city: 'Tarragona' },
  { name: 'Lina Colomer', open: true, job: 'Hairdresser', email: 'lina.col@example.com', city: 'Mérida' },
  { name: 'Axel Zapata', open: false, job: 'Taxi driver', email: 'zapata.walton@example.com', city: 'Badajoz' },
  { name: 'Tania Brito',open: true, job: 'Back-end Developer', email: 'brito.walton@example.com', city: 'Málaga' }
]

const fields = ref<FieldFilter[]> ([
  {'code': 'job', 'name': 'Profesión', 'selected': true},
  {'code': 'open', 'name': 'Busca empleo', 'selected': false},
  {'code': 'email', 'name': 'Email', 'selected': true},
  {'code': 'city', 'name': 'Ciudad', 'selected': true},
])

const selectedFields = computed(() => {
  return fields.value.filter((field) => { return field.selected }).map(field => field.code)
})

</script>

<template>
  <div class="px-4 sm:px-6 lg:px-8">
    <div class="sm:flex sm:items-center">
      <div class="sm:flex-auto">
        <h1 class="text-base font-semibold leading-6 text-gray-900">Trabajadores</h1>
        <p class="mt-2 text-sm text-gray-700">Listado de trabajadores que muestra su nombre, profesión, email, ciudad donde reside y si está disponible para trabajar.</p>
      </div>
      <div class="mt-4 sm:ml-16 sm:mt-0 sm:flex space-x-4">
        <FieldsFilterDropDown class="ml-2" v-model="fields" />
      </div>
    </div>
    <div class="mt-8 flow-root">
      <div class="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
        <div class="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
          <table class="min-w-full divide-y divide-gray-300">
            <thead>
              <tr>
                <th scope="col" class="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-0">Nombre</th>
                <th scope="col" v-if="selectedFields.includes('open')" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Busca empleo</th>
                <th v-if="selectedFields.includes('job')" scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Profesión</th>
                <th v-if="selectedFields.includes('email')" scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Email</th>
                <th v-if="selectedFields.includes('city')" scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Ciudad</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              <tr v-for="person in people" :key="person.email">
                <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-0">{{ person.name }}</td>
                <td v-if="selectedFields.includes('open')" class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                  <div v-if="person.open">Sí</div>
                  <div v-else>No</div>
                </td>
                <td v-if="selectedFields.includes('job')" class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.job }}</td>
                <td v-if="selectedFields.includes('email')" class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.email }}</td>
                <td v-if="selectedFields.includes('city')" class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.city }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>
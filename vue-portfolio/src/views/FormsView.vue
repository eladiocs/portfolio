<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Person } from '@/model/person'
import { InformationCircleIcon, PlusIcon } from '@heroicons/vue/24/solid'
import SidePanel from '../components/SidePanel.vue'
import Wizard from '../components/Wizard.vue'
import PersonHeaderData from '../components/PersonHeaderData.vue'
import PersonDetail from '../components/PersonDetail.vue'
import PersonJob from '../components/PersonJob.vue'
import { WizardStepStatus } from '@/model/wizard-step-status'
import DropDown from '../components/DropDown.vue'
import { cloneDeep, isEmpty } from 'lodash'
import { personValidator } from '@/validators/person-validator'

import {
  PencilSquareIcon, EllipsisVerticalIcon, TrashIcon
} from '@heroicons/vue/20/solid'

const people = ref<Person[]>([])
const person = ref<Person>()
const sidePanelVisible = ref<boolean>(false)
const sidePanelTitle = ref<string>()
const sidePanelDescription = ref<string>()
const errors = ref<Object>({})
const stepDetailStatus = ref<WizardStepStatus>(WizardStepStatus.UNVALIDATED)
const stepJobStatus = ref<WizardStepStatus>(WizardStepStatus.UNVALIDATED)

people.value = [
  { id: '1', name: 'Miguel Vilar', open: true, job: 'Front-end Developer', email: 'miguel@example.com', city: 'Madrid' },
  { id: '2', name: 'Nestor Salcedo', open: true, job: 'Carpenterer', email: 'nestor@example.com', city: 'Sevilla' },
  { id: '3', name: 'Ana Ramos', open: true, job: 'Financial advisor', email: 'ana.ramos@example.com', city: 'Barcelona' },
  { id: '4', name: 'Cintia Monzon', open: false, job: 'Engineer', email: 'cintia@example.com', city: 'Tarragona' },
  { id: '5', name: 'Lina Colomer', open: true, job: 'Hairdresser', email: 'lina.col@example.com', city: 'Mérida' },
  { id: '6', name: 'Axel Zapata', open: false, job: 'Taxi driver', email: 'zapata.walton@example.com', city: 'Badajoz' },
  { id: '7', name: 'Tania Brito',open: true, job: 'Back-end Developer', email: 'brito.walton@example.com', city: 'Málaga' }
]

const steps = computed(() => [
  { name: 'Detalles', component: PersonDetail, visible: true, status: stepDetailStatus.value },
  { name: 'Empleo', component: PersonJob, visible: true, status: stepJobStatus.value }
])

const dropdownMenuItems = ref([
  { name: 'Editar', icon: PencilSquareIcon, action: 'onEdit'},
  { name: 'Eliminar', icon: TrashIcon, action: 'onDelete'},

])

function add(){
  resetSteps()
  sidePanelVisible.value = true
  person.value = {} as Person
}

function edit(personData: Person){
  resetSteps()
  sidePanelVisible.value = true
  person.value = cloneDeep(personData)
}

function swapElement(personData: Person) {
  const updatedArray = people.value.map(obj => 
    obj.id === personData.id ? personData : obj
  );
  people.value.splice(0, people.value.length, ...updatedArray);
}

function onDelete(personData: Person) {
  people.value = people.value.filter((item: any) => item.id !== personData.id)
}

function resetSteps() {
  errors.value = {}
  stepDetailStatus.value = WizardStepStatus.UNVALIDATED
  stepJobStatus.value = WizardStepStatus.UNVALIDATED

}

function validateSteps(personData: Person) {
  stepDetailStatus.value = WizardStepStatus.VALIDATED
  stepJobStatus.value = WizardStepStatus.VALIDATED

  Object.entries(errors.value).forEach(function([field, fieldErrors]) {
    if (field.startsWith('jobData.')) {
      stepJobStatus.value = WizardStepStatus.ERROR
    } else {
      stepDetailStatus.value = WizardStepStatus.ERROR
    }
  })
}

async function onSave(personData: Person){
  errors.value = await personValidator.validate(personData)
  validateSteps(personData)

  if (isEmpty(errors.value)) {
    if(personData.id) {
      swapElement(personData)
      sidePanelVisible.value = false
    } else {
      personData.id = (people.value.length + 1).toLocaleString()
      people.value.push(personData)
      sidePanelVisible.value = false
    }
  }
}

</script>

<template>
  <div class="flex items-center justify-between">
    <div class="mr-2">
      <h1 class="text-base font-semibold leading-6 text-gray-900">Personas</h1>
      <p class="mt-2 text-sm text-gray-700">Puede agregar personas al listado usando el wizard que abre el botón añadir.</p>
    </div>
    <button type="button" class="block rounded-md bg-sky-950 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-sky-700" title="Añadir" @click="add">
      <PlusIcon class="h-5 w-5"/>
    </button>
  </div>
  <div class="px-4 py-3">
    <div class="mt-4 flow-root">
      <div class="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
        <div class="inline-block min-w-full py-2 align-middle lg:px-4">
          <div v-show="people.length > 0">
            <table class="min-w-full divide-y divide-gray-300">
              <thead>
                <tr>
                  <th scope="col" class="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900">Nombre</th>
                  <th scope="col" class="w-1/12 px-3 py-3.5 text-left text-sm font-semibold text-gray-900"></th>
                  <th class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Busca empleo</th>
                  <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Profesión</th>
                  <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Email</th>
                  <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Ciudad</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr v-for="person in people" :key="person.email">
                  <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900">{{ person.name }}</td>
                  <td>
                    <DropDown v-if="dropdownMenuItems.length > 0" :object="person" :dropdownMenuItems="dropdownMenuItems" title="Acciones" @onEdit="edit(person)" @onDelete="onDelete">
                      <EllipsisVerticalIcon class="h-6 w-6 text-red-600 hover:text-red-800"/>
                    </DropDown>
                  </td>
                  <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                    <div v-if="person.open">Sí</div>
                    <div v-else>No</div>
                  </td>
                  <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.job }}</td>
                  <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.email }}</td>
                  <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.city }}</td>
                </tr>
              </tbody>
            </table>
            <div class="h-[8rem]"></div>
          </div>
          <div v-show="(!people || people.length === 0)" class="rounded-md bg-blue-50 p-4">
            <div class="flex">
              <div class="flex-shrink-0">
                <InformationCircleIcon class="h-5 w-5 text-blue-400" aria-hidden="true" />
              </div>
              <div class="ml-3 flex-1 md:flex md:justify-between">
                <p class="text-sm text-blue-700">No se han encontrado personas.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>


  <SidePanel v-model="person" v-model:visible="sidePanelVisible" :title="sidePanelTitle" :description="sidePanelDescription" :headerComponent="PersonHeaderData">
    <Wizard v-model="person" :steps="steps" saveButtonText="Guardar" :errors="errors" @onCancel="sidePanelVisible = false" @onSave="onSave"/>    
  </SidePanel>
</template>

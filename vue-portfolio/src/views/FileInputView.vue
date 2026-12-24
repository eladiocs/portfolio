<script setup lang="ts">
import { ref, computed } from 'vue'
import type { File } from '@/model/file'
import DropDown from '@/components/DropDown.vue'
import UploadFileDialog from '@/components/UploadFileDialog.vue'
import { useLanguage } from '@/util/use-language'

import { InformationCircleIcon, TrashIcon, PencilSquareIcon } from '@heroicons/vue/20/solid'

import {  
  PlusIcon,
  EllipsisVerticalIcon,
} from '@heroicons/vue/20/solid'

const fileInput = ref<any>(null);
const files = ref<File[]>([]);
const filesAux = ref<File[]>([]);
const fileUploadDialogVisible = ref<boolean>(false)
const file = ref<File>()
const { isEnglish } = useLanguage()

const dropdownMenuItems = computed(() => [
  { name: isEnglish.value ? 'Delete' : 'Eliminar', icon: TrashIcon, action: 'onDelete'}
])

const onAddFileConfirmation = () => {
  fileUploadDialogVisible.value = false
  files.value = files.value.concat(filesAux.value)
};

const onAddFile = () => {
  file.value = {name: undefined, displayName: undefined, description: undefined, size: undefined}
  filesAux.value = []
  fileUploadDialogVisible.value = true
};

const onUploadFileButtonClick = () => {
  fileInput.value = document.querySelector('input[type="file"]');
  if (fileInput.value) {
    fileInput.value.click();
  }
};

const handleFileUpload = (event: any) => {
  file.value!.name = event.target.files[0].name
  file.value!.size = event.target.files[0].size
  filesAux.value.push(file.value!)
};

function onDelete(file: any) {
  files.value = files.value.filter((item: any) => item.name !== file.name)
}
</script>

<template>
  <div class="lg:w-1/2 sm:w-full">
    <div class="flex justify-between items-center">
      <div class="mr-2 mb-2">
        <h1 class="text-base font-semibold leading-6 text-gray-900 mb-2">{{ isEnglish ? 'Documents' : 'Documentos' }}</h1>
        <p class="text-sm text-gray-700">{{ isEnglish ? 'You can upload files such as documents or photos:' : 'Puede subir archivos tales como documentos o fotos:' }}</p>
      </div>
      <button type="button" class="block rounded-md bg-sky-950 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-sky-700" :title="isEnglish ? 'Add' : 'Añadir'" @click="onAddFile">
        <PlusIcon class="h-5 w-5"/>
      </button>
    </div>
    <input type="file" class="hidden" @change="handleFileUpload"/>
    <div class="overflow-visible mt-4">
      <table v-show="files.length > 0" class="min-w-full divide-y divide-gray-300">
        <thead>
          <tr>
            <th scope="col" class="py-3 pl-4 pr-3 text-left text-sm font-semibold text-gray-900">{{ isEnglish ? 'Document name' : 'Nombre del documento' }}</th>
            <th scope="col" class="px-3 py-3 text-left text-sm font-semibold text-gray-900"></th>
            <th scope="col" class="px-3 py-3 text-left text-sm font-semibold text-gray-900">{{ isEnglish ? 'Size' : 'Tamaño' }}</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr v-for="(file, index) in files" :key="index">
            <td class="whitespace-nowrap py-3 pl-4 pr-3 text-sm font-medium text-gray-900 max-w-[12rem] truncate">
              <div v-if="file.displayName" class="font-semibold">{{ file.displayName }}</div>
              <div v-else class="font-semibold">{{ file.name }}</div>
              <div v-if="file.description" class="font-normal">{{ file.description }}</div>
            </td>
            <td class="whitespace-nowrap px-3 py-3 text-sm text-gray-500">
              <DropDown v-if="dropdownMenuItems.length > 0" :object="file" :dropdownMenuItems="dropdownMenuItems" :title="isEnglish ? 'Actions' : 'Acciones'" @onDelete="onDelete(file)">
                <EllipsisVerticalIcon class="h-6 w-6 text-red-600 hover:text-red-800"/>
              </DropDown>
            </td>
            <td class="whitespace-nowrap px-3 py-3 text-sm text-gray-500">{{ (file.size! / 1000000).toFixed(2) }} MB</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-show="files.length === 0" class="rounded-md bg-blue-50 p-4">
      <div class="flex">
        <div class="flex-shrink-0">
          <InformationCircleIcon class="h-5 w-5 text-blue-400" aria-hidden="true" />
        </div>
        <div class="ml-3 flex-1 md:flex md:justify-between">
          <p class="text-sm text-blue-700">{{ isEnglish ? 'No files have been attached.' : 'No ha adjuntado ningún archivo.' }}</p>
        </div>
      </div>
    </div>
  </div>

  <UploadFileDialog v-model="file" v-model:visible="fileUploadDialogVisible" @onUploadFileButtonClick="onUploadFileButtonClick" @onOkButtonClick="onAddFileConfirmation"/>  

</template>
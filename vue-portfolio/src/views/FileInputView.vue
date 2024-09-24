<script setup lang="ts">
import { ref, computed } from 'vue'
import type { File } from '@/model/file'
import DropDown from '@/components/DropDown.vue'
import UploadFileDialog from '@/components/UploadFileDialog.vue'

import { InformationCircleIcon, TrashIcon, PencilSquareIcon } from '@heroicons/vue/20/solid'

import {  
  PlusIcon,
  EllipsisVerticalIcon,
} from '@heroicons/vue/24/outline'

const fileInput = ref<any>(null);
const files = ref<any>([{name: 'Sample name', displayName:'Sample file', description:'Sample description'}]);
const filesAux = ref<any>([]);
const fileUploadDialogVisible = ref<boolean>(false)
const fileUploadDialogModel = ref<File>({name: 'Sample name', displayName:'Sample file', description:'Sample description'})

const dropdownMenuItems = ref([
  { name: 'Eliminar', icon: TrashIcon, action: 'onDelete'}
])

const onAddFile = () => {
  filesAux.value = []
  fileUploadDialogModel.value = {name: undefined, displayName: undefined, description: undefined}
  fileUploadDialogVisible.value = true
};

const onAddFileConfirmation = () => {
  fileUploadDialogVisible.value = false
  files.value = files.value.concat(filesAux.value)
};

const onUploadFileButtonClick = () => {
  fileInput.value = document.querySelector('input[type="file"]');
  if (fileInput.value) {
    fileInput.value.click();
  }
};

const handleFileUpload = (event: any) => {
  const uploadedFiles = Array.from(event.target.files);
  filesAux.value.push(...uploadedFiles);
  fileUploadDialogModel.value.name = filesAux.value[filesAux.value.length - 1].name
};

function onDelete(file: any) {
  files.value = files.value.filter((item: any) => item.name !== file.name)
}
</script>

<template>
  <div class="grid grid-cols-2">
    <div class="col-span-1">
      <div class="flex justify-between items-center mt-2">
        <div>
          <h1 class="text-base font-semibold text-gray-900 pb-2">Documentos</h1>
          <p class="text-sm text-gray-700">A continuación, puede gestionar los documentos que aparecerán en esta sección:</p>
        </div>
        <button type="button" class="block rounded-md bg-sky-950 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-sky-700" title="Añadir" @click="onAddFile">
          <PlusIcon class="h-5 w-5"/>
        </button>
        <input type="file" class="hidden" @change="handleFileUpload"/>
      </div>
      <div class="overflow-visible mt-4">
        <table v-show="files.length > 0" class="min-w-full divide-y divide-gray-300">
          <thead>
            <tr>
              <th scope="col" class="py-3 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-0">Nombre del documento</th>
              <th scope="col" class="px-3 py-3 text-left text-sm font-semibold text-gray-900"></th>
              <th scope="col" class="px-3 py-3 text-left text-sm font-semibold text-gray-900">Tamaño</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr v-for="(file, index) in files" :key="index">
              <td class="whitespace-nowrap px-3 py-3 text-sm font-medium text-gray-900 max-w-[12rem] truncate">
                <div class="font-semibold">{{ file.name }}</div><!--FIXME-->
                <div class="font-normal">Descripción del documento</div>
              </td>
              <td class="whitespace-nowrap px-3 py-3 text-sm text-gray-500">
                <DropDown v-if="dropdownMenuItems.length > 0" :object="file" :dropdownMenuItems="dropdownMenuItems" title="Acciones" @onDelete="onDelete(file)">
                  <EllipsisVerticalIcon class="h-6 w-6 text-red-600 hover:text-red-800"/>
                </DropDown>
              </td>
              <td class="whitespace-nowrap px-3 py-3 text-sm text-gray-500">{{ (file.size / 1000000).toFixed(2) }} MB</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-show="files.length === 0" class="rounded-md bg-blue-50 p-3">
        <div class="flex">
          <div class="flex-shrink-0">
            <InformationCircleIcon class="h-5 w-5 text-blue-400" aria-hidden="true" />
          </div>
          <div class="ml-3 flex-1 md:flex md:justify-between">
            <p class="text-sm text-blue-700">No ha adjuntado ningún archivo.</p>
          </div>
        </div>
      </div>
    </div>
  </div>

  <UploadFileDialog v-model="fileUploadDialogModel" v-model:visible="fileUploadDialogVisible" @onUploadFileButtonClick="onUploadFileButtonClick" @onOkButtonClick="onAddFileConfirmation"/>  

</template>
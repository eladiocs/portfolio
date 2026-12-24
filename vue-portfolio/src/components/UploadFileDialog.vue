<script setup lang="ts">
import { ref, computed } from 'vue'
import type { PropType } from 'vue'
import type { File } from '@/model/file'
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/vue'
import { FormElementType } from '@/model/form-element-type'
import FormElement from '@/components/FormElement.vue'
import { useLanguage } from '@/util/use-language'

const props = defineProps({
  modelValue: {
    type: Object as PropType<File>,
    required: true,
    default: () => ({})
  },
  visible: {
    type: Boolean,
    required: true,
    default: () => (false)
  }
})

const emit = defineEmits(['update:modelValue', 'update:visible', 'onOkButtonClick', 'onUploadFileButtonClick'])

const file = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const errors = ref({})
const { isEnglish } = useLanguage()

function close() {
  emit('update:visible', false)
}

</script>

<template>
  <Dialog :open="visible" @close="close" class="relative z-50">
    <div class="fixed inset-0 bg-black/30" aria-hidden="true" />

    <div class="fixed inset-0 flex w-screen items-center justify-center p-4">
      <DialogPanel class="relative transform overflow-hidden rounded-lg bg-white px-4 pb-4 pt-5 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:p-6">
        <div>
          <DialogTitle as="h3" class="text-base font-semibold leading-6 text-gray-900">{{ isEnglish ? 'New document' : 'Nuevo documento' }}</DialogTitle>
          <p class="mt-2 text-sm text-gray-700">{{ isEnglish ? 'Enter the details for the new document:' : 'A continuación, rellene los datos del nuevo documento:' }}</p>
          <div class="mt-4 space-y-2">
            <FormElement :type="FormElementType.FILE" v-model="file.name" field="name" :label="isEnglish ? 'Select a document:' : 'Seleccione el nuevo documento:'" :errors="errors" @onClick="$emit('onUploadFileButtonClick')" />
            <FormElement :type="FormElementType.TEXT" v-model="file.displayName" field="displayName" :label="isEnglish ? 'Display name:' : 'Nombre a mostrar:'" :uppercase="false" :errors="errors" />
            <FormElement :type="FormElementType.TEXT" v-model="file.description" field="description" :label="isEnglish ? 'Description:' : 'Descripción:'" :uppercase="false" :errors="errors" />
          </div>
        </div>
        <div class="mt-5 flex space-x-2 justify-end">
          <button type="button" class="block rounded-md bg-amber-200 px-3 py-2 text-center text-sm font-semibold text-black shadow-sm hover:bg-amber-400" @click="close()">{{ isEnglish ? 'Cancel' : 'Cancelar' }}</button>
          <button type="button" class="block rounded-md bg-sky-950 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-sky-700" @click="$emit('onOkButtonClick')">{{ isEnglish ? 'Save' : 'Guardar' }}</button>
        </div>
      </DialogPanel>
    </div>
  </Dialog>
</template>
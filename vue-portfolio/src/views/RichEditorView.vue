<script setup lang="ts">
import { ref } from 'vue';
import { useLanguage } from '@/util/use-language'
import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css'

const bedaInfoContent = ref<string>()
const editorOptions = {
  theme: 'snow',
  modules: {
    toolbar: false
  }
};
const { isEnglish } = useLanguage()

</script>

<template>
  <div>
    <div>
      <h1 class="text-base font-semibold leading-6 text-gray-900">{{ isEnglish ? 'Rich text editor' : 'Editor de texto enriquecido' }}</h1>
      <p class="text-sm text-gray-700 mt-2 mb-4">{{ isEnglish ? 'You can enter formatted text, lists, links, images or even videos:' : 'Puede introducir texto formateado, listas, enlaces, fotos o incluso vídeos:' }}</p>
      <QuillEditor v-model:content="bedaInfoContent" contentType="html" :placeholder="isEnglish ? 'Write here' : 'Escribe aquí'"
        :toolbar="[
          ['bold', 'italic', 'underline', { 'color': [] }],
          ['blockquote', 'link'],
          ['image', 'video'],
          [{ 'list': 'ordered' }, { 'list': 'bullet' }, { 'align': [] }],
          [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
          [{ 'font': [] }],
          ['clean']
        ]"/>
    </div>
    <div class="mt-4">
      <h1 class="font-semibold text-base text-gray-900">{{ isEnglish ? 'Result:' : 'Resultado:' }}</h1>
      <div class="-ml-3.5">
        <QuillEditor v-model:content="bedaInfoContent" contentType="html" :disabled="true" :readOnly="true" :options="editorOptions"/>
      </div>
    </div>
  </div>

</template>

<style scoped>
:deep(.ql-container) {
    @apply h-[16rem] lg:w-1/2 sm:w-full bg-white font-sans;
}
:deep(.ql-toolbar) {
    @apply lg:w-1/2 sm:w-full;
}
:deep(.ql-editor) {
    @apply text-sm leading-6 text-base !important;
}
:deep(.ql-container.ql-snow.ql-disabled) {
    @apply border-none;
}
:deep(.ql-snow .ql-tooltip) {
    @apply left-0 !important;
}
:deep(.ql-container.ql-snow.ql-disabled .ql-editor) {
    @apply pt-1;
}

</style>
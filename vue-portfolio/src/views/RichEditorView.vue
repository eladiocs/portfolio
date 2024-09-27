<script setup lang="ts">
import { ref } from 'vue';
import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css'

const bedaInfoContent = ref<string>()
const editorOptions = {
  theme: 'snow',
  modules: {
    toolbar: false
  }
};

</script>

<template>
  <div class="overflow-hidden fixed w-full h-full z-50">
    <div>
      <QuillEditor v-model:content="bedaInfoContent" contentType="html" placeholder="Escribe aquí"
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
    <div class="mt-6">
      <h1 class="font-semibold mt-2 text-sm text-sky-950">Resultado:</h1>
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

</style>
<script setup lang="ts">
import type { PropType } from 'vue';
import { computed } from 'vue'
import type { Person } from '@/model/person'
import { FormElementType } from '@/model/form-element-type'
import FormElement from '@/components/FormElement.vue'
import { useLanguage } from '@/util/use-language'

const props = defineProps({
  modelValue: {
    type: Object as PropType<Person>,
    required: true,
    default: () => ({})
  },
  errors: {
    type: Object,
    required: false,
    default: () => ({})
  },
})

const emit = defineEmits(['update:modelValue'])

const person = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})
const { isEnglish } = useLanguage()
</script>

<template>
  <form>
    <div class="py-5 text-sm">
      <h2 class="text-base font-semibold leading-7 text-gray-900">{{ isEnglish ? 'Employment status' : 'Condición laboral' }}</h2>
      <p class="mt-1 text-sm leading-6 text-gray-600">
        {{ isEnglish ? 'Enter the person’s job and whether they are looking for work:' : 'A continuación, rellene los campos relativos al empleo de la persona y a si está o no buscando empleo:' }}
      </p>
      <div class="mt-2 rounded-lg bg-white px-4 pt-3 pb-5 sm:px-6">
        <div class="space-y-6">
          <FormElement :type="FormElementType.TEXT" v-model="person.job" field="jobData.job" :label="isEnglish ? 'Job' : 'Empleo'" :uppercase="false" :errors="errors" />
          <FormElement :type="FormElementType.CHECKBOX" v-model="person.open" field="open" :label="isEnglish ? 'Looking for work?' : '¿Busca empleo?'" :errors="errors"/>
        </div>
      </div>
    </div>
  </form>
</template>
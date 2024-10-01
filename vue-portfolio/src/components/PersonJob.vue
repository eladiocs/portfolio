<script setup lang="ts">
import type { PropType } from 'vue';
import { ref, computed } from 'vue'
import type { Person } from '@/model/person'
import { FormElementType } from '@/model/form-element-type'
import FormElement from '@/components/FormElement.vue'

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
</script>

<template>
  <form>
    <div class="py-10 text-sm">
      <h2 class="text-base font-semibold leading-7 text-gray-900">Condición laboral</h2>
      <p class="mt-1 text-sm leading-6 text-gray-600">
        A continuación, rellene los campos relativos al empleo de la persona y a si está o no buscando empleo:
      </p>
      <div class="mt-6 rounded-lg bg-white px-4 py-5 sm:px-6">
        <div class="border-r border-gray-900/10 sm:border-none pr-4 sm:pr-1">
          <div class="space-y-6">
            <FormElement :type="FormElementType.TEXT" v-model="person.job" field="jobData.job" label="Empleo" :uppercase="false" :errors="errors" />
            <FormElement :type="FormElementType.CHECKBOX" v-model="person.open" field="open" label="¿Busca empleo?" :errors="errors"/>
          </div>
        </div>
      </div>
    </div>
  </form>
</template>
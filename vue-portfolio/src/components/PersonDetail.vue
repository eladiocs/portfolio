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
      <h2 class="text-base font-semibold leading-7 text-gray-900">{{ isEnglish ? 'Personal details' : 'Detalles personales' }}</h2>
      <p class="mt-1 text-sm leading-6 text-gray-600">
        {{ isEnglish ? 'Enter the person’s name, email address and city:' : 'A continuación, rellene los campos relativos al nombre de la persona, email y ciudad:' }}
      </p>
      <div class="mt-2 rounded-lg bg-white px-4 pt-3 pb-5 sm:px-6">
        <div class="space-y-3">
          <FormElement :type="FormElementType.TEXT" v-model="person.name" field="name" :label="isEnglish ? 'Name' : 'Nombre'" :uppercase="false" :errors="errors" />
          <FormElement :type="FormElementType.TEXT" v-model="person.email" field="email" label="Email" :uppercase="false" :errors="errors" />
          <FormElement :type="FormElementType.TEXT" v-model="person.city" field="city" :label="isEnglish ? 'City' : 'Ciudad'" :uppercase="false" :errors="errors" />
        </div>
      </div>
    </div>
  </form>
</template>
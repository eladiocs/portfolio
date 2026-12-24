<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import type { PropType } from 'vue';
import { type WizardStep } from '@/model/wizard-step'
import { Semantic } from '@/model/semantic'
import { WizardStepStatus } from "@/model/wizard-step-status";
import i18n  from '@/i18n'
import Button from './Button.vue'
import { useLanguage } from '@/util/use-language'

import { 
  ChevronLeftIcon, 
  ChevronRightIcon,
  ExclamationCircleIcon,
  CheckCircleIcon
} from '@heroicons/vue/20/solid'

const props = defineProps({
  modelValue: {
    type: Object,
    required: true,
    default: () => ({})
  },
  steps: {
    type: Array as PropType<WizardStep[]>,
    required: true,
    default: () => ([])
  },
  errors: {
    type: Object,
    required: false,
    default: () => ({})
  },
  saveButtonText: {
    type: String,
    required: false,
    default: () => (i18n.global.t('comp.Wizard.finish'))
  },
  saveButtonVisible: {
    type: Boolean,
    required: false,
    default: () => (true)
  },
  cursor: {
    type: Number,
    required: false,
    default: () => (0)
  },
  tabMode: {
    type: Boolean,
    required: false,
    default: () => (false)
  }
})

const emit = defineEmits(['update:modelValue', 'onCancel', 'onSave', 'onStepChange', 'onStepEvent'])
const { isEnglish } = useLanguage()

const visibleSteps = computed(() => props.steps.filter((item) => item.visible))

const forwardedModelValue = ref<Object | null | undefined>(props.modelValue)
const cursor = ref<number>(props.cursor)
emit('onStepChange', props.cursor)

watch(() => props.modelValue, (newVal, oldVal) => {
  forwardedModelValue.value = newVal
  select(0)
})

watch(() => props.steps, (newVal, oldVal) => {
  // Show the first step with errors
  for (let i = 0; i < visibleSteps.value.length; i++) {
    if (visibleSteps.value[i].status === WizardStepStatus.ERROR) {
      select(i)
      break
    }
  }
})

watch(() => cursor.value, (newVal, oldVal) => {
  emit('onStepChange', newVal)
})

function previous() {
  if (cursor.value > 0) {
    cursor.value--
  }
}

function select(index: number) {
  cursor.value = index
}

function next() {
  if (cursor.value < visibleSteps.value.length - 1) {
    cursor.value++
  }
}

</script>

<template>
  <nav :aria-label="isEnglish ? 'Wizard steps' : 'Pasos del asistente'">
    <!-- WIZARD -->
    <ol v-if="!tabMode" role="list" class="flex space-x-8 items-center">
      <li v-for="(step, index) in visibleSteps" :key="step.name" class="flex-1 relative">
        <a v-if="index < cursor" href="#" class="group complete" @click="select(index)">
          <span class="text-base font-medium text-sky-800 group-hover:text-sky-950">{{ step.name }}</span>
        </a>
        <a v-else-if="index == cursor" href="#" class="current" aria-current="step" @click="select(index)">
          <span class="text-base font-semibold text-sky-800">{{ step.name }}</span>
        </a>
        <a v-else href="#" class="group upcoming" @click="select(index)">
          <span class="text-base font-medium text-gray-500 group-hover:text-gray-900">{{ step.name }}</span>
        </a>
        <div class="absolute top-5 right-4">
          <ExclamationCircleIcon v-show="step.status === WizardStepStatus.ERROR" class="h-5 w-5 text-red-600" aria-hidden="true" />
          <CheckCircleIcon v-show="step.status === WizardStepStatus.VALIDATED" class="h-5 w-5 text-green-600" aria-hidden="true" />
        </div>
      </li>
    </ol>
    <!-- TABS -->
    <ol v-else role="list" class="space-y-4 flex space-x-8 space-y-0">
      <li v-for="(step, index) in visibleSteps" :key="step.name" class="flex-1 relative">
        <a v-if="index == cursor" href="#" class="flex flex-col border-l-4 border-sky-800 py-2 pl-4 border-l-0 border-b-4 pl-0 pb-2" aria-current="step" @click="select(index)">
          <span class="text-base font-semibold text-sky-800">{{ step.name }}</span>
        </a>
        <a v-else href="#" class="group flex flex-col border-l-4 border-transparent py-2 pl-4 hover:border-gray-900 border-l-0 border-b-4 pl-0 pb-2" @click="select(index)">
          <span class="text-base font-semibold text-sky-800 group-hover:text-gray-900">{{ step.name }}</span>
        </a>
      </li>
    </ol>
  </nav> 

  <div v-for="(step, index) in visibleSteps" :key="step.name" v-show="index == cursor" class="h-[24rem]">
    <component :is="step.component" v-model="forwardedModelValue" :errors="errors" @onStepEvent="$emit('onStepEvent', $event)"></component>
  </div>

  <div class="flex">
    <button type="button" class="flex-none p-1.5 text-sky-950" :title="isEnglish ? 'Previous' : 'Anterior'" @click="previous" :class="cursor > 0 ? 'visible': 'invisible'">
      <ChevronLeftIcon class="h-8 w-8" aria-hidden="true" />
    </button>
    
    <div class="grow flex justify-center">     
      <button type="button" class="mr-2 block rounded-md bg-amber-200 px-3 py-2 text-center text-sm font-semibold text-black shadow-sm hover:bg-amber-400" @click="$emit('onCancel', $event)">{{ isEnglish ? 'Cancel' : 'Cancelar' }}</button>
      <button type="button" class="block rounded-md bg-sky-950 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-sky-700" @click="$emit('onSave', forwardedModelValue)">{{ saveButtonText }}</button>
    </div>

    <button type="button" class="flex-none p-1.5 text-sky-950" :title="isEnglish ? 'Next' : 'Siguiente'" @click="next" :class="cursor < steps.length - 1 ? 'visible' : 'invisible'">
      <ChevronRightIcon class="h-8 w-8" aria-hidden="true" />
    </button>
  </div>
</template>

<style scoped>
.complete {
  @apply flex flex-col border-b-4 border-sky-800 py-2 pl-4 hover:border-sky-950 pb-2 pl-0 pt-4;
}

.current {
  @apply flex flex-col border-b-4 border-sky-800 py-2 pl-4 pb-2 pl-0 pt-4;
}

.upcoming {
  @apply flex flex-col border-b-4 border-gray-200 py-2 pl-4 hover:border-gray-900 pb-2 pl-0 pt-4;
}
</style>
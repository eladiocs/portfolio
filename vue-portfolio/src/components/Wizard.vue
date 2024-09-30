<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import type { PropType } from 'vue';
import { type WizardStep } from '@/model/wizard-step'
import { Semantic } from '@/model/semantic'
import { WizardStepStatus } from "@/model/wizard-step-status";
import i18n  from '@/i18n'
import Button from './Button.vue'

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
  <nav aria-label="Wizard Tabs">
    <!-- WIZARD -->
    <ol v-if="!tabMode" role="list" class="space-y-4 md:flex md:space-x-8 md:space-y-0">
      <li v-for="(step, index) in visibleSteps" :key="$t(step.name)" class="md:flex-1 relative">
        <a v-if="index < cursor" href="#" class="group complete" @click="select(index)">
          <span class="text-base font-medium text-red-600 group-hover:text-red-800">{{ $t(step.name) }}</span>          
        </a>
        <a v-else-if="index == cursor" href="#" class="current" aria-current="step" @click="select(index)">
          <span class="text-base font-semibold text-red-600">{{ $t(step.name) }}</span>
        </a>
        <a v-else href="#" class="group upcoming" @click="select(index)">
          <span class="text-base font-medium text-gray-500 group-hover:text-gray-900">{{ $t(step.name) }}</span>          
        </a>
        <div class="absolute top-5 right-4">
          <ExclamationCircleIcon v-show="step.status === WizardStepStatus.ERROR" class="h-5 w-5 text-red-600" aria-hidden="true" />
          <CheckCircleIcon v-show="step.status === WizardStepStatus.VALIDATED" class="h-5 w-5 text-green-600" aria-hidden="true" />
        </div>
      </li>
    </ol>
    <!-- TABS -->
    <ol v-else role="list" class="space-y-4 md:flex md:space-x-8 md:space-y-0">
      <li v-for="(step, index) in visibleSteps" :key="$t(step.name)" class="md:flex-1 relative">
        <a v-if="index == cursor" href="#" class="flex flex-col border-l-4 border-red-600 py-2 pl-4 md:border-l-0 md:border-b-4 md:pl-0 md:pb-2" aria-current="step" @click="select(index)">
          <span class="text-base font-semibold text-red-600">{{ $t(step.name) }}</span>
        </a>
        <a v-else href="#" class="group flex flex-col border-l-4 border-transparent py-2 pl-4 hover:border-gray-900 md:border-l-0 md:border-b-4 md:pl-0 md:pb-2" @click="select(index)">
          <span class="text-base font-semibold text-red-600 group-hover:text-gray-900">{{ $t(step.name) }}</span>
        </a>
      </li>
    </ol>
  </nav> 

  <div v-for="(step, index) in visibleSteps" :key="$t(step.name)" v-show="index == cursor">
    <component :is="step.component" v-model="forwardedModelValue" :errors="errors" @onStepEvent="$emit('onStepEvent', $event)"></component>
  </div>

  <div class="flex">
    <button type="button" class="flex-none p-1.5 text-red-600" title="Anterior" @click="previous" v-show="cursor > 0">
      <ChevronLeftIcon class="h-8 w-8" aria-hidden="true" />
    </button>
    
    <div class="grow flex justify-center">
      <Button v-if="saveButtonVisible" :semantic="Semantic.PRIMARY" class="mr-2 w-24 h-10" @click="$emit('onSave', forwardedModelValue)">          
        {{ saveButtonText }}
      </Button>       
      
      <Button :semantic="Semantic.DARK" @click="$emit('onCancel', $event)" class="w-24 h-10">          
        Cancelar
      </Button> 
    </div>

    <button type="button" class="flex-none p-1.5 text-red-600" title="Siguiente" @click="next" v-show="cursor < steps.length - 1">
      <ChevronRightIcon class="h-8 w-8" aria-hidden="true" />
    </button>
  </div>
</template>

<style scoped>
.complete {
  @apply flex flex-col border-l-4 border-red-600 py-2 pl-4 hover:border-red-800 md:border-l-0 md:border-t-4 md:pb-0 md:pl-0 md:pt-4;
}

.current {
  @apply flex flex-col border-l-4 border-red-600 py-2 pl-4 md:border-l-0 md:border-t-4 md:pb-0 md:pl-0 md:pt-4;
}

.upcoming {
  @apply flex flex-col border-l-4 border-gray-200 py-2 pl-4 hover:border-gray-900 md:border-l-0 md:border-t-4 md:pb-0 md:pl-0 md:pt-4;
}
</style>
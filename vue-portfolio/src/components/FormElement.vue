<script setup lang="ts">
// import i18n  from '@/i18n'
// import { ref, computed, onMounted, watch } from 'vue'
// import { ExclamationCircleIcon, CalendarIcon } from '@heroicons/vue/20/solid'
// import { isBoolean, isEmpty, cloneDeep } from "lodash-es"
// import { getObjectProperty, addPropertyToObject } from '@/util/model-util'
// import { formatDate, parseDate, apiFetch, formatToCurrency, formatToPercentage } from '@/util/util'
// import { isValidDate } from '@/validators/utils'
// import { FormElementType } from '@/model/form-element-type'
// import { Switch } from '@headlessui/vue'
// import { Datepicker, Autocomplete } from 'tw-elements'
// import type { PropType } from 'vue'

// const props = defineProps({
//   modelValue: {
//     type: [Object, String, Number, Boolean, Array]
//   },
//   type: {
//     type: Object as PropType<FormElementType>,
//     required: true,
//     default: () => (FormElementType.TEXT)
//   },
//   label: {
//     type: String,
//   },
//   field: {
//     type: String,
//     required: true
//   },
//   required: {
//     type: Boolean,
//     default: () => (false)
//   },
//   disabled: {
//     type: Boolean,
//     default: () => (false)
//   },
//   uppercase: {
//     type: Boolean,
//     default: () => (true)
//   },
//   placeholder: {
//     type: String,
//     required: false,
//     default: () => (undefined)
//   },
//   //NUMBER PROPS
//   min: {
//     type: String,
//     default: () => ("0")
//   },
//   //END NUMBER PROPS
//   // SELECT PROPS
//   options: {
//     type: Array as PropType<Array<any>>,
//     default: () => ([])
//   },
//   optionLabel: {
//     type: String,
//     default: () => ("")
//   },
//   optionValue: {
//     type: String,
//   },
//   equalityAttr: {
//     type: String,
//     default: () => ("id")
//   },
//   emptyOption: {
//     type: Boolean,
//     default: () => (false)
//   },
//   emptyOptionValue: {
//     type: [Object, String, Number],
//     default: () => (undefined)
//   },
//   // END SELECT PROPS
//   // TEXTAREA PROPS
//   textareaRows: {
//     type: Number,
//     default: () => (4)
//   },
//   // END TEXTAREA PROPS
//   // CHECKBOX PROPS
//   checkboxValue: {
//     type: [Object, String, Number, Boolean],
//     default: () => (undefined)
//   },
//   // END CHECKBOX PROPS
//   // AUTOCOMPLETE PROPS
//   labelField: {
//     type: String,
//     default: () => ("")
//   },
//   itemContentFunction: {
//     type: String,
//     default: () => (null)
//   },
//   searchUrl: {
//     type: String,
//     default: () => ("")
//   },
//   searchField: {
//     type: String,
//     default: () => ("")
//   },
//   searchExample: {
//     type: Object,
//     default: () => ({})
//   },
//   searchMinLength: { //Minimum input length to start search.
//     type: Number,
//     default: () => (0)
//   },
//   // END AUTOCOMPLETE PROPS
//   // DATE PROPS
//   minDate: {
//     type: Date,
//     default: () => (null)
//   },
//   maxDate: {
//     type: Date,
//     default: () => (null)
//   },
//   //END DATE PROPS
//   errors: {
//     type: Object,
//     default: () => ({})
//   }
// })

// const emit = defineEmits(['update:modelValue', 'onInput', 'onChange'])

// const autocompleteText = ref<string>()

// const currencyValue = ref<string>()
// const percentageValue = ref<string>()

// const formElementValue = computed({
//   get() {
//     if (props.type === FormElementType.SELECT && !isEmpty(props.modelValue) && !props.optionValue) {
//       const objectModelValue = props.modelValue as any
//       if (props.equalityAttr in objectModelValue) {
//         const selectedOption = props.options.find(option => objectModelValue[props.equalityAttr] === option[props.equalityAttr])
//         if (selectedOption) {
//           return selectedOption
//         }
//       }
//     } 
//     else if (props.type === FormElementType.DATE && !isEmpty(props.modelValue) && isValidDate(props.modelValue as string)) {
//       const formattedDate = formatDate(new Date(props.modelValue as string), 'DD/MMM/YYYY').replace(/(?<=.{3})./, char => char.toUpperCase())
//       return formattedDate

//     } 

//     return props.modelValue
//   },
//   set(value) {
//     if (props.type === FormElementType.DATE) {
//       let date = parseDate(value, 'DD/MMM/YYYY')
      
//       if (!isValidDate(date)) {
//         date = parseDate((value as string).replace(/(?<=.{3})./, char => char.toLowerCase()), 'DD/MMM/YYYY')
//       }

//       if (isValidDate(date)) {
//         value = formatDate(date, 'YYYY-MM-DD')
//       }
//     }
//     emit('update:modelValue', value)
//     emit('onChange', value)
//   }
// })

// watch(() => props.modelValue, () => {
//   if (props.type === FormElementType.AUTOCOMPLETE) {
//     // Update autocompleteText
//     if (!isEmpty(props.modelValue)) {
//       const objectPropertyValue = getObjectProperty(props.modelValue as any, props.labelField)

//       if (objectPropertyValue) {
//         autocompleteText.value = objectPropertyValue
//       }
//     } else {
//       autocompleteText.value = undefined
//     }
//   } else if (props.type === FormElementType.CURRENCY) {
//     if (props.modelValue !== undefined) {
//       currencyValue.value = formatToCurrency(props.modelValue?.toString())
//     } else {
//       currencyValue.value = undefined
//     }
//   } else if (props.type === FormElementType.PERCENTAGE) {
//     if (props.modelValue !== undefined) {
//       percentageValue.value = formatToPercentage(props.modelValue?.toString())
//     }
//   }
// })

// onMounted(() => {
//   if (props.type === FormElementType.DATE) {
//     new Datepicker(
//       document.getElementById('datepicker-' + props.field),
//       {
//         startDay: 1,
//         inline: true,
//         format: "dd/mmm/yyyy",
//         min: props.minDate,
//         max: props.maxDate,
//         monthsFull: [
//           i18n.global.t('datepicker.monthsFull.january'),
//           i18n.global.t('datepicker.monthsFull.february'),
//           i18n.global.t('datepicker.monthsFull.march'),
//           i18n.global.t('datepicker.monthsFull.april'),
//           i18n.global.t('datepicker.monthsFull.may'),
//           i18n.global.t('datepicker.monthsFull.june'),
//           i18n.global.t('datepicker.monthsFull.july'),
//           i18n.global.t('datepicker.monthsFull.august'),
//           i18n.global.t('datepicker.monthsFull.september'),
//           i18n.global.t('datepicker.monthsFull.october'),
//           i18n.global.t('datepicker.monthsFull.november'),
//           i18n.global.t('datepicker.monthsFull.december')
//         ],
//         monthsShort: [
//           i18n.global.t('datepicker.monthsShort.january'),
//           i18n.global.t('datepicker.monthsShort.february'),
//           i18n.global.t('datepicker.monthsShort.march'),
//           i18n.global.t('datepicker.monthsShort.april'),
//           i18n.global.t('datepicker.monthsShort.may'),
//           i18n.global.t('datepicker.monthsShort.june'),
//           i18n.global.t('datepicker.monthsShort.july'),
//           i18n.global.t('datepicker.monthsShort.august'),
//           i18n.global.t('datepicker.monthsShort.september'),
//           i18n.global.t('datepicker.monthsShort.october'),
//           i18n.global.t('datepicker.monthsShort.november'),
//           i18n.global.t('datepicker.monthsShort.december')
//         ],
//         weekdaysFull: [
//           i18n.global.t('datepicker.weekdaysFull.sunday'),
//           i18n.global.t('datepicker.weekdaysFull.monday'),
//           i18n.global.t('datepicker.weekdaysFull.tuesday'),
//           i18n.global.t('datepicker.weekdaysFull.wednesday'),
//           i18n.global.t('datepicker.weekdaysFull.thursday'),
//           i18n.global.t('datepicker.weekdaysFull.friday'),
//           i18n.global.t('datepicker.weekdaysFull.saturday')
//         ],
//         weekdaysShort: [
//           i18n.global.t('datepicker.weekdaysShort.sunday'),
//           i18n.global.t('datepicker.weekdaysShort.monday'),
//           i18n.global.t('datepicker.weekdaysShort.tuesday'),
//           i18n.global.t('datepicker.weekdaysShort.wednesday'),
//           i18n.global.t('datepicker.weekdaysShort.thursday'),
//           i18n.global.t('datepicker.weekdaysShort.friday'),
//           i18n.global.t('datepicker.weekdaysShort.saturday')
//         ],
//         weekdaysNarrow: [
//           i18n.global.t('datepicker.weekdaysNarrow.sunday'),
//           i18n.global.t('datepicker.weekdaysNarrow.monday'),
//           i18n.global.t('datepicker.weekdaysNarrow.tuesday'),
//           i18n.global.t('datepicker.weekdaysNarrow.wednesday'),
//           i18n.global.t('datepicker.weekdaysNarrow.thursday'),
//           i18n.global.t('datepicker.weekdaysNarrow.friday'),
//           i18n.global.t('datepicker.weekdaysNarrow.saturday')
//         ]
//       },
//       {
//         datepickerCellContent: "mx-auto group-[:not([data-te-datepicker-cell-disabled]):not([data-te-datepicker-cell-selected]):hover]:bg-neutral-300 group-[[data-te-datepicker-cell-selected]]:bg-red-600 group-[[data-te-datepicker-cell-selected]]:text-white group-[:not([data-te-datepicker-cell-selected])[data-te-datepicker-cell-focused]]:bg-neutral-100 group-[[data-te-datepicker-cell-focused]]:data-[te-datepicker-cell-selected]:bg-red-600 group-[[data-te-datepicker-cell-current]]:border-solid group-[[data-te-datepicker-cell-current]]:border-black group-[[data-te-datepicker-cell-current]]:border dark:group-[:not([data-te-datepicker-cell-disabled]):not([data-te-datepicker-cell-selected]):hover]:bg-white/10 dark:group-[[data-te-datepicker-cell-current]]:border-white dark:group-[:not([data-te-datepicker-cell-selected])[data-te-datepicker-cell-focused]]:bg-white/10 dark:text-white dark:group-[[data-te-datepicker-cell-disabled]]:text-neutral-500",
//       }
//     )
//   } else if (props.type === FormElementType.AUTOCOMPLETE) {
//     const autocompleteElement = document.getElementById('autocomplete-' + props.field)
//     let dataFilter = undefined

//     // Update autocompleteText
//     if (!isEmpty(props.modelValue)) {
//       const objectPropertyValue = getObjectProperty(props.modelValue as any, props.labelField)

//       if (objectPropertyValue) {
//         autocompleteText.value = objectPropertyValue
//       }
//     }

//     // Data filter
//     if (props.searchUrl) {
//       dataFilter = async (value: string) => {
//         const objectFilter = addPropertyToObject(props.searchExample, props.searchField, value)

//         const options = {
//           method: 'POST',
//           body: JSON.stringify(objectFilter),
//           headers: {
//             'Accept': 'application/json',
//             'Content-Type': 'application/json',
//             'Referrer-Policy': 'no-referrer-when-downgrade',
//           }  
//         }

//         return await apiFetch<any[]>(props.searchUrl, options)
//       }
//     } else {
//       dataFilter = (value: string) => {
//         return props.options.filter((item) => {
//           return getObjectProperty(item, props.labelField).toLowerCase().includes(value.toLowerCase())
//         })
//       }
//     }

//     new Autocomplete(autocompleteElement, {
//       filter: dataFilter,
//       displayValue: (value: any) => getObjectProperty(value, props.labelField),
//       itemContent: props.itemContentFunction,
//       threshold: props.searchMinLength,
//       debounce: 500,
//       noResults: i18n.global.t('comp.Global.noResultsFound')
//     })

//     autocompleteElement!.addEventListener('itemSelect.te.autocomplete', (e: any) => {
//       if (!isEmpty(e.value)) {
//         formElementValue.value = e.value
//         autocompleteText.value = getObjectProperty(e.value, props.labelField)
//       }
//     })

//     autocompleteElement!.addEventListener('update.te.autocomplete', (e: any) => {

//     })

//     autocompleteElement!.addEventListener('close.te.autocomplete', (e: any) => {
//       if (isEmpty(formElementValue.value)) {
//         autocompleteText.value = undefined
//       } else if (autocompleteText.value !== getObjectProperty(formElementValue.value, props.labelField)) {
//         autocompleteText.value = undefined
//         formElementValue.value = undefined
//       } 
//     })

//     autocompleteElement!.addEventListener('open.te.autocomplete', (e: any) => {
//       if (isEmpty(formElementValue.value)) {
//         const inputElement = document.getElementById(props.field)
        
//         if (inputElement) {
//           inputElement.dispatchEvent(new Event('input'))
//         }
//       }
//     })
//   } else if (props.type === FormElementType.CURRENCY) {
//     if (props.modelValue !== undefined) {
//       currencyValue.value = formatToCurrency(props.modelValue?.toString())
//     }
//   } else if (props.type === FormElementType.PERCENTAGE) {
//     if (props.modelValue !== undefined) {
//       percentageValue.value = formatToPercentage(props.modelValue?.toString())
//     }
//   }
// })

// function currencyValueFocus() {
//   if(currencyValue.value) {
//     currencyValue.value = currencyValue.value!.replace(/[^0-9,]/g, '') // Remove non-numeric characters except commas
//   }
// }

// function currencyValueBlur() {
//   if(isEmpty(currencyValue.value)){
//     currencyValue.value = "0,00 €"
//   }
//   if(currencyValue.value) {
//     currencyValue.value = formatToCurrency(currencyValue.value!)
//     const currencyValueAux = cloneDeep(currencyValue.value)
//     formElementValue.value = parseFloat(currencyValueAux.replace(/[^0-9,]/g, '').replace(",",".")) // Remove non-numeric characters except commas and convert comma to point
//   }
// }

// function percentageValueBlur() {
//   percentageValue.value = formatToPercentage(percentageValue.value!)
//   const percentageValueAux = cloneDeep(percentageValue.value)
//   formElementValue.value = parseFloat(percentageValueAux.replace(/\D/g, '')) // Remove non-numeric characters
// }

// const checkCurrency = (event: KeyboardEvent) => {
//   if(currencyValue.value === undefined) {
//     checkNumber(event)
//   } else {
//     const containsComma = currencyValue.value.includes(',')
//     if(!containsComma) {
//       if (event.key === " " || (event.key !== "Backspace" && event.key !== "Delete" && event.key !== "," && isNaN(Number(event.key)))) {
//         event.preventDefault();
//       }
//     }
//     else {
//       checkNumber(event)
//     }
//   }
// }

// const checkNumber = (event: KeyboardEvent) => {
//   if (event.key === " " || (event.key !== "Backspace" && event.key !== "Delete" && isNaN(Number(event.key))) ) {
//     event.preventDefault();
//   }
// }

</script>

<template>
  <!-- <div>
    <label v-show="label && !([FormElementType.CHECKBOX, FormElementType.SWITCH, FormElementType.NULLABLE_SWITCH]).includes(type)" :for="field" class="block text-sm font-medium leading-6 text-gray-900 mb-2">{{ label }} <span v-if="required">*</span></label>
    <div class="relative">
      <div v-if="type === FormElementType.SELECT">
        <select v-model="formElementValue" :id="field" :disabled="disabled" class="mt-2 block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-gray-800 sm:text-sm sm:leading-6 disabled:bg-slate-50 disabled:text-gray-400 disabled:border-slate-200 disabled:shadow-none">
          <option v-if="emptyOption" :value="emptyOptionValue"></option>
          <option v-for="(option, index) in options" :key="index" :value="optionValue ? option[optionValue] : option">{{ option[optionLabel] }}</option>
        </select>        
        <div v-show="errors[field]" class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-7">
          <ExclamationCircleIcon class="h-5 w-5 text-red-600" aria-hidden="true" />
        </div>
      </div>
      <div v-else-if="type === FormElementType.TEXTAREA">
        <textarea v-model="formElementValue" :id="field" :disabled="disabled" :rows="textareaRows" :placeholder="placeholder" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-gray-800 sm:text-sm sm:leading-6 disabled:bg-slate-50 disabled:text-gray-400 disabled:border-slate-200 disabled:shadow-none" @input="$emit('onInput', ($event.target as HTMLInputElement).value)" />
        <div v-show="errors[field]" class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
          <ExclamationCircleIcon class="h-5 w-5 text-red-600" aria-hidden="true" />
        </div>
      </div>
      <div v-else-if="type === FormElementType.CHECKBOX" class="flex items-center pl-1">
        <input type="checkbox" v-model="formElementValue" :value="checkboxValue ? checkboxValue : formElementValue" :id="field" :disabled="disabled" :class="[disabled ? 'w-4 h-4 text-gray-300 bg-gray-100 border-gray-300 rounded focus:ring-gray-500 dark:focus:ring-gray-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600' : 'h-4 w-4 rounded border-gray-800 text-gray-800 focus:ring-gray-800']" />
        <label v-show="label" :for="field" class="ml-2 text-sm font-medium" :class="disabled ? 'text-gray-400' : 'text-gray-900'">{{ label }} <span v-if="required">*</span></label>
      </div>
      <div v-else-if="type === FormElementType.SWITCH" class="flex items-center pl-1">
        <label v-show="label" :for="field" class="text-sm font-medium text-gray-900">{{ label }} <span v-if="required">*</span></label>
        <Switch v-model="formElementValue" :id="field" :disabled="disabled" class="relative inline-flex h-5 w-10 ml-3 flex-shrink-0 cursor-pointer items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-transparent focus:ring-offset-2">
          <span aria-hidden="true" class="pointer-events-none absolute h-full w-full rounded-md" />
          <span aria-hidden="true" :class="[formElementValue ? 'bg-red-600' : 'bg-gray-200', 'pointer-events-none absolute mx-auto h-4 w-9 rounded-full transition-colors duration-200 ease-in-out']" />
          <span aria-hidden="true" :class="[formElementValue ? 'translate-x-5' : 'translate-x-0', disabled ? 'bg-gray-200 border-gray-400' : 'bg-white border-gray-200', 'pointer-events-none absolute left-0 inline-block h-5 w-5 transform rounded-full border shadow ring-0 transition-transform duration-200 ease-in-out']" />
        </Switch>
      </div>
      <div v-else-if="type === FormElementType.NULLABLE_SWITCH" class="flex items-center pl-1">
        <label v-show="label" :for="field" class="text-sm font-medium text-gray-900">{{ label }} <span v-if="required">*</span></label>
        <Switch v-model="formElementValue" :id="field" :disabled="disabled" class="relative inline-flex h-5 w-10 ml-3 flex-shrink-0 cursor-pointer items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-transparent focus:ring-offset-2">
          <span aria-hidden="true" class="pointer-events-none absolute h-full w-full rounded-md" />
          <span aria-hidden="true" :class="[formElementValue ? 'bg-red-600' : 'bg-gray-200', 'pointer-events-none absolute mx-auto h-4 w-9 rounded-full transition-colors duration-200 ease-in-out']" />
          <span :class="[formElementValue ? 'translate-x-5' : 'translate-x-0',  disabled ? 'bg-gray-200 border-gray-400' : 'bg-white border-gray-200', 'pointer-events-none absolute left-0 inline-block h-5 w-5 transform rounded-full border shadow ring-0 transition-transform duration-200 ease-in-out']">
            <span :class="[formElementValue ? 'opacity-0 duration-100 ease-out' : 'opacity-100 duration-200 ease-in', 'absolute inset-0 flex h-full w-full items-center justify-center transition-opacity']" aria-hidden="true">
              <svg v-show="isBoolean(formElementValue)" class="h-3 w-3 text-gray-400" fill="none" viewBox="0 0 12 12">
                <path d="M4 8l2-2m0 0l2-2M6 6L4 4m2 2l2 2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
            <span :class="[formElementValue ? 'opacity-100 duration-200 ease-in' : 'opacity-0 duration-100 ease-out', 'absolute inset-0 flex h-full w-full items-center justify-center transition-opacity']" aria-hidden="true">
              <svg class="h-3 w-3 text-red-600" fill="currentColor" viewBox="0 0 12 12">
                <path d="M3.707 5.293a1 1 0 00-1.414 1.414l1.414-1.414zM5 8l-.707.707a1 1 0 001.414 0L5 8zm4.707-3.293a1 1 0 00-1.414-1.414l1.414 1.414zm-7.414 2l2 2 1.414-1.414-2-2-1.414 1.414zm3.414 2l4-4-1.414-1.414-4 4 1.414 1.414z" />
              </svg>
            </span>
          </span>
        </Switch>
      </div>
      <div v-else-if="type === FormElementType.DATE">
        <div :id="'datepicker-' + field">
          <input data-te-datepicker-toggle-ref data-te-datepicker-toggle-button-ref type="text" v-model="formElementValue" :id="field" :disabled="disabled" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-gray-800 sm:text-sm sm:leading-6 disabled:bg-slate-50 disabled:text-gray-400 disabled:border-slate-200 disabled:shadow-none" />
          <button data-te-datepicker-toggle-ref data-te-datepicker-toggle-button-ref :class="[disabled ? 'pointer-events-none text-gray-400' : '']" class="justify-content-center absolute right-0.5 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center border-none bg-transparent outline-none hover:text-red-600 focus:text-red-600 dark:text-neutral-200 dark:hover:text-red-600 dark:focus:text-red-600 [&>svg]:h-5 [&>svg]:w-5">
            <CalendarIcon />
          </button>
          <div v-show="errors[field]" class="pointer-events-none absolute inset-y-0 right-6 flex items-center pr-3">
            <ExclamationCircleIcon class="h-5 w-5 text-red-600" aria-hidden="true" />
          </div>
        </div>
      </div>
      <div v-else-if="type === FormElementType.AUTOCOMPLETE">
        <div :id="'autocomplete-' + field">
          <input type="text" v-model="autocompleteText" :id="field" autocomplete="given-name" :disabled="disabled" :placeholder="placeholder" :class="{'uppercase': uppercase}" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 disabled:placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-gray-800 sm:text-sm sm:leading-6 disabled:bg-slate-50 disabled:text-gray-400 disabled:border-slate-200 disabled:shadow-none" @input="$emit('onInput', ($event.target as HTMLInputElement).value)" />
        </div>
        <div v-show="errors[field]" class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
          <ExclamationCircleIcon class="h-5 w-5 text-red-600" aria-hidden="true" />
        </div>
      </div>
      <div v-else-if="type === FormElementType.PASSWORD">
        <input type="password" v-model="formElementValue" :id="field" autocomplete="off" :disabled="disabled" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-gray-800 sm:text-sm sm:leading-6 disabled:bg-slate-50 disabled:text-gray-400 disabled:border-slate-200 disabled:shadow-none" @input="$emit('onInput', ($event.target as HTMLInputElement).value)" />
        <div v-show="errors[field]" class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
          <ExclamationCircleIcon class="h-5 w-5 text-red-600" aria-hidden="true" />
        </div>
      </div>
      <div v-else-if="type === FormElementType.NUMBER">
        <input type="number" v-model="formElementValue" @keydown="checkNumber" :id="field" :disabled="disabled" :min="min" :placeholder="placeholder" :class="{'uppercase': uppercase}" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-gray-800 sm:text-sm sm:leading-6 disabled:bg-slate-50 disabled:text-gray-400 disabled:border-slate-200 disabled:shadow-none" @input="$emit('onInput', ($event.target as HTMLInputElement).value)" />
        <div v-show="errors[field]" class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
          <ExclamationCircleIcon class="h-5 w-5 text-red-600" aria-hidden="true" />
        </div>
      </div>
      <div v-else-if="type === FormElementType.CURRENCY">
        <input type="text" v-model="currencyValue" @keydown="checkCurrency" @focus="currencyValueFocus" @blur="currencyValueBlur" :id="field" :disabled="disabled" :placeholder="placeholder" :class="{'uppercase': uppercase}" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-gray-800 sm:text-sm sm:leading-6 text-right disabled:bg-slate-50 disabled:text-gray-400 disabled:border-slate-200 disabled:shadow-none" @input="$emit('onInput', ($event.target as HTMLInputElement).value)" />
        <div v-show="errors[field]" class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
          <ExclamationCircleIcon class="h-5 w-5 text-red-600" aria-hidden="true" />
        </div>
      </div>
      <div v-else-if="type === FormElementType.PERCENTAGE">
        <input type="text" v-model="percentageValue" @keydown="checkNumber" @blur="percentageValueBlur" :id="field" :disabled="disabled" :placeholder="placeholder" :class="{'uppercase': uppercase}" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-gray-800 sm:text-sm sm:leading-6 text-right disabled:bg-slate-50 disabled:text-gray-400 disabled:border-slate-200 disabled:shadow-none" @input="$emit('onInput', ($event.target as HTMLInputElement).value)" />
        <div v-show="errors[field]" class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
          <ExclamationCircleIcon class="h-5 w-5 text-red-600" aria-hidden="true" />
        </div>
      </div>
      <div v-else-if="type === FormElementType.FILE">
        <div class="flex items-center">
          <input type="text" v-model="formElementValue" :id="field" :disabled="true" :placeholder="placeholder" :class="{'uppercase': uppercase}" class="block w-full rounded-l-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-gray-800 sm:text-sm sm:leading-6 disabled:bg-slate-50 disabled:text-gray-400 disabled:border-slate-200 disabled:shadow-none" />
          <button type="button" class="rounded-r-md px-6 py-2 text-sm font-semibold shadow-sm bg-gray-800 text-white enabled:hover:bg-gray-600 disabled:bg-gray-400" @click="$emit('onInput')">
            <span class="uppercase">{{ $t('comp.Global.upload') }}</span>
          </button>
        </div>
        <div v-show="errors[field]" class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
          <ExclamationCircleIcon class="h-5 w-5 text-red-600" aria-hidden="true" />
        </div>
      </div>
      <div v-else>
        <input :type="type" v-model="formElementValue" :id="field" autocomplete="given-name" :disabled="disabled" :placeholder="placeholder" :class="{'uppercase': uppercase}" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-gray-800 sm:text-sm sm:leading-6 disabled:bg-slate-50 disabled:text-gray-400 disabled:border-slate-200 disabled:shadow-none" @input="$emit('onInput', ($event.target as HTMLInputElement).value)" />
        <div v-show="errors[field]" class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
          <ExclamationCircleIcon class="h-5 w-5 text-red-600" aria-hidden="true" />
        </div>
      </div>
    </div>
    <p v-show="errors[field]" v-for="(error, index) in errors[field]" :key="index" class="mt-1 text-xs text-red-600">{{ error }}</p>
  </div> -->
</template>
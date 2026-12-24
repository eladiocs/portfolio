<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { CambridgeCalendarDate } from '@/model/cambridge-calendar-date'
import dayjs from 'dayjs'
import isToday from 'dayjs/plugin/isToday'
import 'dayjs/locale/es'
import 'dayjs/locale/en'
import { useLanguage } from '@/util/use-language'
import {
  ChevronRightIcon, ChevronLeftIcon
} from '@heroicons/vue/20/solid'

dayjs.extend(isToday)

const viewDate = ref(dayjs(new Date()))
const cambridgeCalendarDates = ref<CambridgeCalendarDate[]>()
const { language, isEnglish } = useLanguage()

watch(language, (locale) => {
  dayjs.locale(locale)
}, { immediate: true })

const daystoPrepend = computed(() => {
  const startOfMonth = viewDate.value.startOf("month")
  const startOfFirstWeek = startOfMonth.startOf("week")
  const daysToFirstDay = startOfMonth.diff(startOfFirstWeek, "day")
  return Array.from(new Array(daysToFirstDay).keys())
})

const shiftMonth = function (amount: number) {
  viewDate.value = viewDate.value.add(amount, 'month')
  refreshCambridgeCalendarDates()
}

const weekDays = computed(() => language.value === 'en'
  ? ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  : ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'])
const weekDaysShort = computed(() => language.value === 'en'
  ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  : ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'])


function refreshCambridgeCalendarDates() {
  const cambridgeCalendarDatesAux = []
  const startOfRange = viewDate.value.startOf('month').add(-1,'day')
  const endOfRange = viewDate.value.endOf('month').add(-1,'day')

  let currentDate = startOfRange

  while (currentDate.isBefore(endOfRange) || currentDate.isSame(endOfRange)) {
    currentDate = currentDate.add(1, 'day')
    cambridgeCalendarDatesAux.push({'date': currentDate, 'dateKey': currentDate.format('YYYY-MM-DD')} as CambridgeCalendarDate)
  }

  cambridgeCalendarDates.value = cambridgeCalendarDatesAux
}

refreshCambridgeCalendarDates()
</script>

<template>
  <div class="grid gap-4 grid-cols-12">
    <div class="col-span-12 lg:col-span-9">
      <div id="main-calendar" class="rounded-[1rem]">
        <h2 class="text-base font-semibold leading-7 text-gray-900 mb-5">{{ isEnglish ? 'Calendar' : 'Calendario' }}</h2>
        <div class="border border-gray-300 rounded-[1rem]">
          <div class="flex justify-between p-2 rounded-t-[1rem] bg-sky-950">
            <button :title="isEnglish ? 'Previous month' : 'Mes anterior'">
              <ChevronLeftIcon class="h-5 w-5 text-white cursor-pointer" @click="shiftMonth(-1)"/>
            </button>
            <span class="text-base capitalize text-white">{{ viewDate.format('MMMM YYYY') }}</span>
            <button :title="isEnglish ? 'Next month' : 'Mes siguiente'">
              <ChevronRightIcon class="h-5 w-5 text-white cursor-pointer" @click="shiftMonth(1)"/>
            </button>
          </div>
          <div class="grid grid-cols-7 gap-1 pt-5 pb-4 bg-white font-bold">
            <div v-for="(d,index) in weekDays" :key="index" class="text-center hidden md:block">
              <div>{{ d }}</div>
            </div>
            <div v-for="(d,index) in weekDaysShort" :key="index" class="text-center block md:hidden">
              <div>{{ d }}</div>
            </div>
          </div>
          <div class="grid grid-cols-7 bg-white rounded-b-[1rem] pb-4">
            <div v-for="(p, index) in daystoPrepend" :key="index"></div>
            <div class="grid grid-rows-6 h-[4rem] md:h-[8rem] justify-center" v-for="(cambridgeCalendarDate, index) in cambridgeCalendarDates" :key="index">
              <div class="grid row-span-1 place-content-center"><div class="flex w-8 h-8 items-center justify-center rounded-full text-gray-900" :class="[cambridgeCalendarDate.date.isToday() ? 'bg-red-600 text-white' : '']">{{ cambridgeCalendarDate.date.format('D') }}</div></div>
              <div class="grid row-span-4 place-content-start justify-center">
                <!-- <div class="mt-1" v-for="(cambridgeExamPeriod, indexCambridgeExamPeriod) in cambridgeCalendarDate.cambridgeExamPeriods" :key="indexCambridgeExamPeriod">
                  <ExamSublevelCalendarPill v-if="cambridgeExamPeriod.cambridgeExam!.examType?.sublevel" :examSublevel="cambridgeExamPeriod.cambridgeExam!.examType?.sublevel" :cambridgeExamPeriod="cambridgeExamPeriod"/>
                </div> -->
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

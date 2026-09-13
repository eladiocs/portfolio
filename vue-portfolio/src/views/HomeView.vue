<script setup lang="ts">
import fotocv from '@/assets/foto.jpg'
import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  BriefcaseIcon,
  AcademicCapIcon,
} from '@heroicons/vue/24/outline'

interface Experience {
  role: string
  company: string
  period: string
  description: string
}

interface Education {
  title: string
  institution: string
  period: string
}

const experience: Experience[] = [
  {
    role: 'Desarrollador Frontend',
    company: 'Ms2s Innovación (Granada)',
    period: 'Jul 2022 - Presente',
    description: 'Desarrollo de aplicaciones web con Vue 3, TypeScript y Tailwind CSS. Integración de APIs ligadas a modelos personalizados. Vistas responsivas adaptadas a todo tipo de dispositivos. Uso de Claude Code como agente IA para agilizar el desarrollo.',
  },
  {
    role: 'Desarrollador Salesforce (Prácticas)',
    company: 'NTTDATA (Sevilla)',
    period: 'Mar 2022 - Jun 2022',
    description: 'Diseño y creación de una Recruitment App para un proyecto interno.',
  },
  {
    role: 'Técnico SIG',
    company: 'Scottish and Southern Energy (Reading, UK)',
    period: 'Mar 2020 - Feb 2022',
    description: 'Captura y recopilación de datos precisos de activos de la red eléctrica del Reino Unido. Formulación de consultas espaciales para identificar patrones en los datos.',
  },
  {
    role: 'Técnico SIG',
    company: 'Cyient (Reading, UK)',
    period: 'Ene 2019 - Feb 2020',
    description: 'Verificación de parcelas de cultivo para la Agencia Rural de Pagos. Digitalización de mapas a partir de imágenes satelitales y fotografía aérea.',
  },
]

const education: Education[] = [
  {
    title: 'Máster SIG en IA, Machine Learning y Ciencia de Datos Espaciales',
    institution: 'MappingGIS',
    period: '2026 (en curso)',
  },
  {
    title: 'Grado Superior en Desarrollo de Aplicaciones Multiplataforma (DAM)',
    institution: 'Instituto de Fomento Ocupacional (Maracena)',
    period: '2020 - 2022',
  },
  {
    title: 'Máster en Sistemas de Información Geográfica',
    institution: 'Universidad de Birkbeck (Londres)',
    period: '2017 - 2019',
  },
  {
    title: 'Licenciatura en Ciencias Ambientales',
    institution: 'Universidad de Granada',
    period: '2009 - 2014',
  },
]
</script>

<template>
  <div class="max-w-4xl">
    <!-- Header -->
    <div class="rounded-xl border border-gray-200 bg-white shadow-sm p-6 lg:p-8">
      <div class="flex flex-col items-center text-center sm:flex-row sm:items-center sm:text-left gap-6">
        <img :src="fotocv" alt="Foto" class="h-20 w-20 lg:h-24 lg:w-24 rounded-full object-cover ring-4 ring-sky-950/10 shrink-0">
        <div>
          <h1 class="font-bold text-xl lg:text-3xl text-sky-950">Eladio Carmona Sánchez</h1>
          <p class="mt-1 text-base lg:text-lg font-medium text-gray-600">Desarrollador Frontend · Técnico GIS</p>
        </div>
      </div>

      <p class="mt-6 text-xs lg:text-sm leading-6 text-gray-500">
        Vue 3, TypeScript, JavaScript, HTML, CSS, Sass, Tailwind, Bootstrap, Git, Node.js, Java, Python, PostgreSQL, MongoDB, Vitest, Jest, ArcGIS, QGIS, PostGIS, Claude Code
      </p>

      <div class="mt-6 pt-6 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div class="flex items-center gap-2 text-xs lg:text-sm text-gray-600">
          <PhoneIcon class="h-4 w-4 text-sky-950 shrink-0" aria-hidden="true" />
          +34 647 656 279
        </div>
        <div class="flex items-center gap-2 text-xs lg:text-sm text-gray-600">
          <EnvelopeIcon class="h-4 w-4 text-sky-950 shrink-0" aria-hidden="true" />
          eladiocs_91@hotmail.com
        </div>
        <div class="flex items-center gap-2 text-xs lg:text-sm text-gray-600">
          <MapPinIcon class="h-4 w-4 text-sky-950 shrink-0" aria-hidden="true" />
          Estepa (Sevilla)
        </div>
      </div>
    </div>

    <!-- Experiencia laboral -->
    <div class="mt-8">
      <h2 class="flex items-center gap-2 font-semibold text-base lg:text-lg text-sky-950">
        <BriefcaseIcon class="h-5 w-5" aria-hidden="true" />
        Experiencia laboral
      </h2>
      <div class="mt-3 space-y-3">
        <div v-for="job in experience" :key="job.role" class="rounded-lg border border-gray-200 border-l-4 border-l-sky-950 bg-white shadow-sm p-4">
          <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <p class="font-semibold text-sm lg:text-base text-sky-950">{{ job.role }}</p>
            <p class="text-xs lg:text-sm text-gray-400">{{ job.period }}</p>
          </div>
          <p class="text-xs lg:text-sm font-medium text-gray-500">{{ job.company }}</p>
          <p class="mt-2 text-sm leading-6 text-gray-700">{{ job.description }}</p>
        </div>
      </div>
    </div>

    <!-- Educación -->
    <div class="mt-8">
      <h2 class="flex items-center gap-2 font-semibold text-base lg:text-lg text-sky-950">
        <AcademicCapIcon class="h-5 w-5" aria-hidden="true" />
        Educación
      </h2>
      <div class="mt-3 space-y-3">
        <div v-for="edu in education" :key="edu.title" class="rounded-lg border border-gray-200 border-l-4 border-l-sky-950 bg-white shadow-sm p-4">
          <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <p class="font-semibold text-sm lg:text-base text-sky-950">{{ edu.title }}</p>
            <p class="text-xs lg:text-sm text-gray-400">{{ edu.period }}</p>
          </div>
          <p class="text-xs lg:text-sm font-medium text-gray-500">{{ edu.institution }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, watch } from 'vue'
import fotocv from '@/assets/foto.jpg'
import { languageKey } from '@/model/language'
import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  BriefcaseIcon,
  AcademicCapIcon,
  CodeBracketIcon,
  LanguageIcon,
} from '@heroicons/vue/24/outline'

interface Experience {
  role: string
  company: string
  period: string
  details: string[]
}

interface Education {
  title: string
  institution: string
  period: string
  details?: string[]
}

const language = inject(languageKey)

if (!language) {
  throw new Error('The language provider is missing.')
}

watch(language, (locale) => {
  const english = locale === 'en'
  document.documentElement.lang = locale
  document.title = english
    ? 'Eladio Carmona Sánchez | Frontend Developer & GIS Specialist'
    : 'Eladio Carmona Sánchez | Desarrollador Frontend y Especialista GIS'
})

const cv = computed(() => {
  if (language.value === 'en') {
    return {
      headline: 'Frontend Developer (React and TypeScript) · GIS and Geospatial Data Specialist',
      phone: '+44 7719602289',
      phoneHref: 'tel:+44 7719602289',
      location: 'Surbiton, Surrey',
      summaryTitle: 'Professional summary',
      summary: 'Frontend Developer with 4+ years of commercial experience building fast, accessible and maintainable web applications with React, TypeScript, JavaScript, Material UI, Vite and TanStack Query, as well as hands-on experience with Vue 3. Advocate of clean architecture, WCAG 2.2 AA accessibility, automated testing and AI-assisted engineering workflows using GitHub Copilot and Claude Code. Combines modern frontend development with an MSc in Geographic Information Systems (Birkbeck, University of London), postgraduate studies in GIS, AI and Spatial Data Science, and experience working with UK electricity network data at SSE.',
      skillsTitle: 'Technical skills',
      experienceTitle: 'Professional experience',
      educationTitle: 'Education',
      additionalTitle: 'Additional information',
      languagesLabel: 'Languages:',
      languages: 'English (C1 – IELTS), Spanish (native)',
      drivingLabel: 'Driving licence:',
      driving: 'Category B',
      interestsLabel: 'Interests:',
      interests: 'Sports, nature, cinema and music',
      skills: [
        { category: 'Frontend and UI', items: 'React, TypeScript, JavaScript (ES6+), HTML5, CSS3/SCSS, Material UI (MUI), Tailwind CSS, design systems, Storybook, responsive and mobile-first design, WCAG 2.2 AA accessibility' },
        { category: 'State, data and APIs', items: 'TanStack Query (React Query / Vue Query), Redux Toolkit, Zustand, Zod, REST APIs, OpenAPI, GraphQL, WebSockets, OAuth 2.0 / OpenID Connect, Node.js, Express' },
        { category: 'Build, AI and testing', items: 'Vite, Webpack, GitHub Copilot, Claude Code, Playwright, Jest, React Testing Library, Cypress, Vitest, Git, GitHub Actions (CI/CD), ESLint, Prettier' },
        { category: 'GIS and geospatial', items: 'Leaflet, QGIS, ArcGIS, PostGIS, PostgreSQL, GeoPandas, Python, R, spatial queries, NetLogo, satellite imagery and UK electricity network data' },
        { category: 'Additional ecosystem', items: 'Vue 3, Nuxt 4, Pinia, Next.js, React Router v7+, MongoDB, Java, Agile/Scrum, Jira, Figma handoff, Core Web Vitals and performance optimisation' },
      ],
      experience: [
        {
          role: 'Frontend Developer',
          company: 'MS2S Innovation (Spain)',
          period: 'Jul 2022 – Oct 2026',
          details: [
            'Developed and maintained responsive, high-performance web applications with React, TypeScript, JavaScript, Material UI, Tailwind CSS and Vue 3.',
            'Built reusable component libraries and shared design systems with Material UI and Storybook; implemented SSR, React Router v7+, forms, error handling and progressive enhancement.',
            'Managed client and server state with TanStack Query, Redux Toolkit, Zustand and Pinia; validated data with Zod and integrated REST, OpenAPI and GraphQL APIs.',
            'Translated Figma designs into WCAG 2.2 AA-accessible interfaces and improved Core Web Vitals using code splitting and lazy loading.',
            'Used GitHub Copilot and Claude Code to accelerate development, testing and code reviews while maintaining strict TypeScript typing.',
            'Maintained unit, integration and E2E tests; contributed to CI/CD pipelines, worked in Agile/Scrum teams and mentored junior developers.',
          ],
        },
        {
          role: 'Salesforce Developer (Internship)',
          company: 'NTT DATA (Seville, Spain)',
          period: 'Mar 2022 – Jun 2022',
          details: [
            'Designed and built an internal Salesforce recruitment application (Recruitment App) as part of a structured enterprise delivery team.',
          ],
        },
        {
          role: 'Asset Data Team Operator',
          company: 'Scottish and Southern Energy (SSE) (Reading, UK)',
          period: 'Mar 2020 – Feb 2022',
          details: [
            'Captured, verified and maintained high-precision geospatial data for UK electricity network assets using QGIS, ArcGIS and proprietary GIS systems.',
            'Created spatial queries to identify anomalies, patterns and data integrity issues across complex infrastructure datasets.',
          ],
        },
        {
          role: 'GIS Technician',
          company: 'Cyient (Reading, UK)',
          period: 'Jan 2019 – Feb 2020',
          details: [
            'Verified agricultural parcels for the UK Rural Payments Agency and digitised maps from high-resolution satellite imagery and aerial photography.',
          ],
        },
      ] as Experience[],
      education: [
        {
          title: 'MSc in GIS, AI, Machine Learning and Spatial Data Science',
          institution: 'MappingGIS',
          period: 'Jan 2026 – Dec 2026',
          details: [
            'Automated GIS workflows with PyQGIS, built optimised spatial databases with PostGIS, analysed spatial data with Python/R and studied ML/Deep Learning for spatial classification and segmentation.',
          ],
        },
        {
          title: 'Higher National Diploma in Multiplatform Application Development (DAM)',
          institution: 'IFO (Maracena)',
          period: '2018 – 2020',
          details: [
            'Object-oriented programming (Java), relational databases (SQL, PL/SQL, Oracle), mobile and desktop interfaces, networking and systems.',
          ],
        },
        {
          title: 'MSc in Geographic Information Systems (GIS)',
          institution: 'Birkbeck, University of London',
          period: '2017 – 2019',
          details: [
            'Projects included a tourist website with an embedded Leaflet map, a wildfire propagation simulation in NetLogo, a PostgreSQL clinic database and Python analysis of night-light records.',
          ],
        },
        {
          title: 'BSc in Environmental Sciences',
          institution: 'University of Granada',
          period: '2009 – 2014',
        },
      ] as Education[],
    }
  }

  return {
    headline: 'Desarrollador Frontend (React y TypeScript) · Especialista en GIS y Datos Geoespaciales',
    phone: '+34 647 656 279',
    phoneHref: 'tel:+34647656279',
    location: 'Estepa, Sevilla',
    summaryTitle: 'Resumen profesional',
    summary: 'Desarrollador Frontend con más de 4 años de experiencia comercial creando aplicaciones web rápidas, accesibles y mantenibles con React, TypeScript, JavaScript, Material UI, Vite y TanStack Query, además de experiencia práctica con Vue 3. Defensor de la arquitectura limpia, la accesibilidad WCAG 2.2 AA, el testing automatizado y los flujos de ingeniería asistidos por IA con GitHub Copilot y Claude Code. Combina el desarrollo frontend moderno con un máster en Sistemas de Información Geográfica (Birkbeck, University of London), formación de posgrado en GIS, IA y Ciencia de Datos Espaciales, y experiencia en datos de la red eléctrica del Reino Unido en SSE.',
    skillsTitle: 'Habilidades técnicas',
    experienceTitle: 'Experiencia profesional',
    educationTitle: 'Formación',
    additionalTitle: 'Información adicional',
    languagesLabel: 'Idiomas:',
    languages: 'Inglés (C1 – IELTS), Español (nativo)',
    drivingLabel: 'Permiso de conducir:',
    driving: 'Tipo B',
    interestsLabel: 'Intereses:',
    interests: 'Deporte, naturaleza, cine y música',
    skills: [
      { category: 'Frontend y UI', items: 'React, TypeScript, JavaScript (ES6+), HTML5, CSS3/SCSS, Material UI (MUI), Tailwind CSS, sistemas de diseño, Storybook, diseño responsive y mobile-first, accesibilidad WCAG 2.2 AA' },
      { category: 'Estado, datos y APIs', items: 'TanStack Query (React Query / Vue Query), Redux Toolkit, Zustand, Zod, REST APIs, OpenAPI, GraphQL, WebSockets, OAuth 2.0 / OpenID Connect, Node.js, Express' },
      { category: 'Build, IA y testing', items: 'Vite, Webpack, GitHub Copilot, Claude Code, Playwright, Jest, React Testing Library, Cypress, Vitest, Git, GitHub Actions (CI/CD), ESLint, Prettier' },
      { category: 'GIS y geoespacial', items: 'Leaflet, QGIS, ArcGIS, PostGIS, PostgreSQL, GeoPandas, Python, R, consultas espaciales, NetLogo, imágenes satelitales y datos de red eléctrica del Reino Unido' },
      { category: 'Ecosistema adicional', items: 'Vue 3, Nuxt 4, Pinia, Next.js, React Router v7+, MongoDB, Java, Agile/Scrum, Jira, handoff desde Figma, Core Web Vitals y optimización de rendimiento' },
    ],
    experience: [
      {
        role: 'Desarrollador Frontend',
        company: 'MS2S Innovation (España)',
        period: 'Jul 2022 – Oct 2026',
        details: [
          'Desarrollo y mantenimiento de aplicaciones web responsive y de alto rendimiento con React, TypeScript, JavaScript, Material UI, Tailwind CSS y Vue 3.',
          'Creación de librerías de componentes reutilizables y sistemas de diseño con Material UI y Storybook; implementación de SSR, React Router v7+, formularios, gestión de errores y mejora progresiva.',
          'Gestión de estado de cliente y servidor con TanStack Query, Redux Toolkit, Zustand y Pinia; validación con Zod e integración de APIs REST, OpenAPI y GraphQL.',
          'Traducción de diseños de Figma a interfaces accesibles WCAG 2.2 AA y optimización de Core Web Vitals con code splitting y lazy loading.',
          'Uso de GitHub Copilot y Claude Code para acelerar desarrollo, testing y revisiones, manteniendo tipado estricto en TypeScript.',
          'Mantenimiento de tests unitarios, de integración y E2E; contribución a pipelines CI/CD, colaboración Agile/Scrum y mentoría a perfiles junior.',
        ],
      },
      {
        role: 'Desarrollador Salesforce (Prácticas)',
        company: 'NTT DATA (Sevilla, España)',
        period: 'Mar 2022 – Jun 2022',
        details: [
          'Diseño y creación de una aplicación interna de selección de personal (Recruitment App) en Salesforce dentro de un equipo de entrega empresarial.',
        ],
      },
      {
        role: 'Asset Data Team Operator',
        company: 'Scottish and Southern Energy (SSE) (Reading, Reino Unido)',
        period: 'Mar 2020 – Feb 2022',
        details: [
          'Captura, verificación y mantenimiento de datos geoespaciales de alta precisión de activos de la red eléctrica del Reino Unido con QGIS, ArcGIS y sistemas GIS propietarios.',
          'Formulación de consultas espaciales para identificar anomalías, patrones y problemas de integridad en conjuntos de datos de infraestructura.',
        ],
      },
      {
        role: 'Técnico GIS',
        company: 'Cyient (Reading, Reino Unido)',
        period: 'Ene 2019 – Feb 2020',
        details: [
          'Verificación de parcelas agrícolas para la UK Rural Payments Agency y digitalización de mapas a partir de imágenes satelitales de alta resolución y fotografía aérea.',
        ],
      },
    ] as Experience[],
    education: [
      {
        title: 'Máster en GIS, IA, Machine Learning y Ciencia de Datos Espaciales',
        institution: 'MappingGIS',
        period: 'Ene 2026 – Dic 2026',
        details: [
          'Automatización de flujos GIS con PyQGIS, bases de datos espaciales optimizadas con PostGIS, análisis de datos espaciales con Python/R y ML/Deep Learning para clasificación y segmentación espacial.',
        ],
      },
      {
        title: 'Técnico Superior en Desarrollo de Aplicaciones Multiplataforma (DAM)',
        institution: 'IFO (Maracena)',
        period: '2018 – 2020',
        details: [
          'Programación orientada a objetos (Java), bases de datos relacionales (SQL, PL/SQL, Oracle), interfaces móviles y de escritorio, redes y sistemas.',
        ],
      },
      {
        title: 'MSc en Geographic Information Systems (GIS)',
        institution: 'Birkbeck, University of London',
        period: '2017 – 2019',
        details: [
          'Proyectos: web turística con mapa interactivo en Leaflet, simulación de propagación de incendios en NetLogo, base de datos PostgreSQL para una clínica y análisis en Python de registros de luz nocturna.',
        ],
      },
      {
        title: 'Grado en Ciencias Ambientales',
        institution: 'Universidad de Granada',
        period: '2009 – 2014',
      },
    ] as Education[],
  }
})
</script>

<template>
  <div class="max-w-4xl">
    <section class="rounded-xl border border-gray-200 bg-white p-6 shadow-sm lg:p-8">
      <div class="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
        <img :src="fotocv" alt="Eladio Carmona Sánchez" class="h-20 w-20 shrink-0 rounded-full object-cover ring-4 ring-sky-950/10 lg:h-24 lg:w-24">
        <div>
          <h1 class="text-xl font-bold text-sky-950 lg:text-3xl">Eladio Carmona Sánchez</h1>
          <p class="mt-1 text-base font-medium text-gray-600 lg:text-lg">{{ cv.headline }}</p>
        </div>
      </div>

      <div class="mt-6 border-t border-gray-100 pt-6">
        <h2 class="text-sm font-semibold text-sky-950 lg:text-base">{{ cv.summaryTitle }}</h2>
        <p class="mt-2 text-sm leading-6 text-gray-700">{{ cv.summary }}</p>
      </div>

      <div class="mt-6 grid grid-cols-1 gap-3 border-t border-gray-100 pt-6 sm:grid-cols-3">
        <div class="flex items-center gap-2 text-xs text-gray-600 lg:text-sm">
          <PhoneIcon class="h-4 w-4 shrink-0 text-sky-950" aria-hidden="true" />
          <a :href="cv.phoneHref" class="hover:text-sky-950">{{ cv.phone }}</a>
        </div>
        <div class="flex items-center gap-2 text-xs text-gray-600 lg:text-sm">
          <EnvelopeIcon class="h-4 w-4 shrink-0 text-sky-950" aria-hidden="true" />
          <a href="mailto:eladiocs_91@hotmail.com" class="break-all hover:text-sky-950">eladiocs_91@hotmail.com</a>
        </div>
        <div class="flex items-center gap-2 text-xs text-gray-600 lg:text-sm">
          <MapPinIcon class="h-4 w-4 shrink-0 text-sky-950" aria-hidden="true" />
          {{ cv.location }}
        </div>
      </div>
    </section>

    <section class="mt-8">
      <h2 class="flex items-center gap-2 text-base font-semibold text-sky-950 lg:text-lg">
        <CodeBracketIcon class="h-5 w-5" aria-hidden="true" />
        {{ cv.skillsTitle }}
      </h2>
      <div class="mt-3 space-y-3">
        <div v-for="skill in cv.skills" :key="skill.category" class="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <h3 class="text-sm font-semibold text-sky-950">{{ skill.category }}</h3>
          <p class="mt-1 text-sm leading-6 text-gray-700">{{ skill.items }}</p>
        </div>
      </div>
    </section>

    <section class="mt-8">
      <h2 class="flex items-center gap-2 text-base font-semibold text-sky-950 lg:text-lg">
        <BriefcaseIcon class="h-5 w-5" aria-hidden="true" />
        {{ cv.experienceTitle }}
      </h2>
      <div class="mt-3 space-y-3">
        <article v-for="job in cv.experience" :key="job.role" class="rounded-lg border border-gray-200 border-l-4 border-l-sky-950 bg-white p-4 shadow-sm">
          <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <h3 class="text-sm font-semibold text-sky-950 lg:text-base">{{ job.role }}</h3>
            <p class="text-xs text-gray-500 lg:text-sm">{{ job.period }}</p>
          </div>
          <p class="text-xs font-medium text-gray-500 lg:text-sm">{{ job.company }}</p>
          <ul class="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-gray-700">
            <li v-for="detail in job.details" :key="detail">{{ detail }}</li>
          </ul>
        </article>
      </div>
    </section>

    <section class="mt-8">
      <h2 class="flex items-center gap-2 text-base font-semibold text-sky-950 lg:text-lg">
        <AcademicCapIcon class="h-5 w-5" aria-hidden="true" />
        {{ cv.educationTitle }}
      </h2>
      <div class="mt-3 space-y-3">
        <article v-for="edu in cv.education" :key="edu.title" class="rounded-lg border border-gray-200 border-l-4 border-l-sky-950 bg-white p-4 shadow-sm">
          <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <h3 class="text-sm font-semibold text-sky-950 lg:text-base">{{ edu.title }}</h3>
            <p class="text-xs text-gray-500 lg:text-sm">{{ edu.period }}</p>
          </div>
          <p class="text-xs font-medium text-gray-500 lg:text-sm">{{ edu.institution }}</p>
          <ul v-if="edu.details" class="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-gray-700">
            <li v-for="detail in edu.details" :key="detail">{{ detail }}</li>
          </ul>
        </article>
      </div>
    </section>

    <section class="mt-8 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <h2 class="flex items-center gap-2 text-base font-semibold text-sky-950 lg:text-lg">
        <LanguageIcon class="h-5 w-5" aria-hidden="true" />
        {{ cv.additionalTitle }}
      </h2>
      <div class="mt-3 space-y-2 text-sm leading-6 text-gray-700 sm:flex sm:justify-between sm:gap-4 sm:space-y-0">
        <p><span class="font-medium text-sky-950">{{ cv.languagesLabel }}</span> {{ cv.languages }}</p>
        <p><span class="font-medium text-sky-950">{{ cv.drivingLabel }}</span> {{ cv.driving }}</p>
        <p><span class="font-medium text-sky-950">{{ cv.interestsLabel }}</span> {{ cv.interests }}</p>
      </div>
    </section>
  </div>
</template>

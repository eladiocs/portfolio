<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import CollapseMenu from '@/components/CollapseMenu.vue'
import { useRouter } from 'vue-router';

import {
  Dialog,
  DialogPanel,  
  TransitionChild,
  TransitionRoot,
} from '@headlessui/vue'

import {  
  XMarkIcon,
  HomeIcon,
  DocumentMagnifyingGlassIcon,
  ClipboardDocumentListIcon,
  ArchiveBoxIcon,
  CalendarDaysIcon,
  Square3Stack3DIcon,
  LinkIcon,
  FolderPlusIcon,
  TableCellsIcon,
  NumberedListIcon
} from '@heroicons/vue/24/outline'

defineProps(['modelValue'])
const emit = defineEmits(['update:modelValue'])

function closeSidebar() {
  emit('update:modelValue', false)
}
const router = useRouter();

router.beforeEach(() => {
  closeSidebar();
});

const navigation = computed(() => [
  {
    name: 'COMPONENTES GENÉRICOS',
    children: [
      { name: 'Colapsables', href: '/collapses', icon: ArchiveBoxIcon, visible: true },
      { name: 'Calendario', href: '/calendar', icon: CalendarDaysIcon, visible: true },
      { name: 'Selector de color', href: '/color-selector', icon: Square3Stack3DIcon, visible: true }
    ],
    visible: true
  },
  {
    name: 'COMPONENTES INPUT',
    children: [
      { name: 'Rich editor', href: '/rich-editor', icon: LinkIcon, visible: true },
      { name: 'File uploader', href: '/file-input', icon: FolderPlusIcon, visible: true },
      { name: 'Dropdown avanzado', href: '/drop-search-add', icon: DocumentMagnifyingGlassIcon, visible: true },
    ],
    visible: true
  },
  {
    name: 'COMPONENTES AVANZADOS',
    children: [
      { name: 'Formularios', href: '/forms', icon: ClipboardDocumentListIcon, visible: true },
      { name: 'Tabla', href: '/table', icon: TableCellsIcon, visible: true },
      { name: 'Histórico', href: '/history', icon: NumberedListIcon, visible: false },
    ],
    visible: true
  }
])

</script>

<template>
  <TransitionRoot as="template" :show="modelValue">
    <Dialog as="div" class="relative z-50 lg:hidden" @close="closeSidebar">
      <TransitionChild as="template" 
        enter="transition-opacity ease-linear duration-300" 
        enter-from="opacity-0"
        enter-to="opacity-100" 
        leave="transition-opacity ease-linear duration-300" 
        leave-from="opacity-100"
        leave-to="opacity-0">
        <div class="fixed inset-0 bg-gray-900/80" />
      </TransitionChild>

      <div class="fixed inset-0 flex">
        <TransitionChild as="template" 
          enter="transition ease-in-out duration-300 transform"
          enter-from="-translate-x-full" 
          enter-to="translate-x-0" 
          leave="transition ease-in-out duration-300 transform"
          leave-from="translate-x-0" 
          leave-to="-translate-x-full">
          <DialogPanel class="relative mr-16 flex w-full max-w-xs flex-1">
            <TransitionChild as="template" 
              enter="ease-in-out duration-300" 
              enter-from="opacity-0"
              enter-to="opacity-100" 
              leave="ease-in-out duration-300" 
              leave-from="opacity-100" 
              leave-to="opacity-0">
              <div class="absolute left-full top-0 flex w-16 justify-center pt-5">
                <button type="button" class="-m-2.5 p-2.5" @click="closeSidebar">
                  <span class="sr-only">Cerrar lateral</span>
                  <XMarkIcon class="h-6 w-6 text-white" aria-hidden="true" />
                </button>
              </div>
            </TransitionChild>

            <!-- Sidebar component, swap this element with another sidebar if you like -->
            <div class="flex grow flex-col gap-y-5 bg-sky-950 pb-4 h-full">
              <nav class="flex flex-1 flex-col pl-6 overflow-y-auto overflow-x-hidden" aria-label="Navigation">
                <div class="py-6">
                  <RouterLink to="/" class="group -mx-2 flex gap-x-3 rounded-l-md p-2 text-sm font-semibold leading-6 text-gray-100 hover:font-bold">
                    <HomeIcon class="h-6 w-6 shrink-0" aria-hidden="true" />Inicio
                  </RouterLink>
                </div>
                <ul role="list" class="flex flex-1 flex-col gap-y-7"> 
                  <template v-for="item in navigation" :key="item.name">
                    <li v-if="item.visible">
                      <CollapseMenu :title="item.name" :defaultOpen="true">
                        <ul role="list" class="-mx-2 mt-2 space-y-1">
                          <template v-for="child in item.children" :key="child.name">
                            <li v-if="child.visible" :key="child.name">                
                              <RouterLink :to="child.href" class="text-gray-100 group flex gap-x-3 rounded-l-md p-2 text-sm leading-6 font-semibold hover:font-bold">
                                <component :is="child.icon" class="h-6 w-6 shrink-0" aria-hidden="true" />
                                <span class="truncate">{{ child.name }}</span>
                              </RouterLink>
                            </li>
                          </template>
                        </ul>
                      </CollapseMenu>
                    </li>
                  </template>
                </ul>
              </nav>
            </div>
          </DialogPanel>
        </TransitionChild>
      </div>
    </Dialog>
  </TransitionRoot>
    <div class="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
      <!-- Sidebar component, swap this element with another sidebar if you like -->
      <div class="flex grow flex-col gap-y-5 bg-sky-950 pb-4 h-full">
        <nav class="flex flex-1 flex-col pl-6 overflow-y-auto overflow-x-hidden" aria-label="Navigation">
          <div class="py-6">
            <RouterLink to="/" class="group -mx-2 flex gap-x-3 rounded-l-md p-2 text-sm font-semibold leading-6 text-gray-100 hover:font-bold">
              <HomeIcon class="h-6 w-6 shrink-0" aria-hidden="true" />Inicio
            </RouterLink>
          </div>
          <ul role="list" class="flex flex-1 flex-col gap-y-7"> 
            <template v-for="item in navigation" :key="item.name">
              <li v-if="item.visible">
                <CollapseMenu :title="item.name" :defaultOpen="true">
                  <ul role="list" class="-mx-2 mt-2 space-y-1">
                    <template v-for="child in item.children" :key="child.name">
                      <li v-if="child.visible" :key="child.name">                
                        <RouterLink :to="child.href" class="text-gray-100 group flex gap-x-3 rounded-l-md p-2 text-sm leading-6 font-semibold hover:font-bold">
                          <component :is="child.icon" class="h-6 w-6 shrink-0" aria-hidden="true" />
                          <span class="truncate">{{ child.name }}</span>
                        </RouterLink>
                      </li>
                    </template>
                  </ul>
                </CollapseMenu>
              </li>
            </template>
          </ul>
        </nav>
      </div>
    </div>
</template>

<style scoped>
.router-link-active,
.router-link-exact-active {
  @apply bg-gray-100 text-gray-800;
}

.router-link-active:hover,
.router-link-exact-active:hover {
  @apply bg-gray-100 text-gray-800;
}
</style>


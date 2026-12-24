<script setup lang="ts">
import Collapse from '../components/Collapse.vue'
import CollapseSwitch from '../components/CollapseSwitch.vue'
import { ref } from 'vue';
import { useLanguage } from '@/util/use-language'


const item = ref<any>({selected: true})
const status = ref<string>('success')
const selectedLocation = ref<string>('Canada')
const { isEnglish } = useLanguage()

function onSwitchChange() {
  !item.value.selected
  selectedLocation.value = ''
  setStatus()
}

function setStatus() {
  if(selectedLocation.value === '') {
    status.value = 'warning'
  } else {
    status.value = 'success'
  }
}

</script>

<template>
  <Collapse :title="isEnglish ? 'Basic' : 'Básico'" :editable="false" class="mt-2 lg:w-2/3 sm:w-full" :default-open="false">
    <template v-slot:body>
      <div class="px-4 pb-4">
        {{ isEnglish ? 'You can place any content here, such as a table or chart.' : 'Aquí podría introducir cualquier información, desde una tabla, un gráfico, etc.' }}
      </div>
    </template>
  </Collapse>
  <Collapse :title="isEnglish ? 'Basic with checkbox' : 'Básico con check'" :editable="true" class="mt-6 lg:w-2/3 sm:w-full" :default-open="false">
    <template v-slot:header>
      <input type="checkbox" class="h-4 w-4 rounded border-sky-950 text-gray-700 focus:ring-sky-950 ml-4"/>
    </template>
    <template v-slot:body>
      <div class="px-4 pb-4">
        {{ isEnglish ? 'This one also lets you select the collapsible panel.' : 'Este además permite marcar el colapsable.' }}
      </div>
    </template>
  </Collapse>
  <CollapseSwitch class="mt-6 lg:w-2/3 sm:w-full" :title="isEnglish ? 'Advanced' : 'Avanzado'" :editable="false" :type="status" v-model:enabled="item.selected" @onSwitchChange="onSwitchChange()">
    <template v-slot:body>
      <div class="px-4 py-4">
        {{ isEnglish ? 'This advanced collapsible panel moves through different states and is enabled with the switch.' : 'Este es un colapsable más avanzado que pasa por diferentes estados y se habilita activando un switch.' }}
        <div class="w-[10rem] mt-4 mb-2">
          <select id="location" name="location" v-model="selectedLocation" @change="setStatus()" class="block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-sky-950 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-sky-950 sm:text-sm sm:leading-6">
            <option value="United States">{{ isEnglish ? 'United States' : 'Estados Unidos' }}</option>
            <option value="Canada">{{ isEnglish ? 'Canada' : 'Canadá' }}</option>
            <option value="Mexico">{{ isEnglish ? 'Mexico' : 'México' }}</option>
          </select>
        </div>
      </div>
    </template>
  </CollapseSwitch>
</template>

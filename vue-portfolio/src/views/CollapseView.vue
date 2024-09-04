<script setup lang="ts">
import Collapse from '../components/Collapse.vue'
import CollapseSwitch from '../components/CollapseSwitch.vue'
import { ref, computed } from 'vue';


const item = ref<any>({selected: true})
const status = ref<string>('success')
const selectedLocation = ref<string>('Canada')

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
  <Collapse title="Colapsable básico" :editable="false" class="mt-2 w-2/3" :default-open="false">
    <template v-slot:body>
      <div class="px-4 pb-4">
        Aquí podría introducir cualquier información, desde una tabla, un gráfico, etc.
      </div>
    </template>
  </Collapse>
  <Collapse title="Colapsable con checkbox" :editable="true" class="mt-6 w-2/3" :default-open="false">
    <template v-slot:header>
      <input type="checkbox" class="h-4 w-4 rounded border-sky-950 text-gray-700 focus:ring-sky-950 ml-4"/>
    </template>
    <template v-slot:body>
      <div class="px-4 pb-4">
        Este además permite marcar el colapsable.
      </div>
    </template>
  </Collapse>
  <CollapseSwitch class="mt-6 w-2/3" title="Colapsable de estados con switch" :editable="false" :type="status" v-model:enabled="item.selected" @onSwitchChange="onSwitchChange()">
    <template v-slot:body>
      <div class="px-4 py-4">
        Este es un colapsable más avanzado que pasa por diferentes estados y se habilita activando un switch.
        <div class="w-[10rem] mt-4 mb-2">
          <select id="location" name="location" v-model="selectedLocation" @change="setStatus()" class="block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-sky-950 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-sky-950 sm:text-sm sm:leading-6">
            <option></option>
            <option>United States</option>
            <option>Canada</option>
            <option>Mexico</option>
          </select>
        </div>
      </div>
    </template>
  </CollapseSwitch>
</template>

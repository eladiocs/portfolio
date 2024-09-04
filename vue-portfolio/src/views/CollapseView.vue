<script setup lang="ts">
import Collapse from '../components/Collapse.vue'
import CollapseSwitch from '../components/CollapseSwitch.vue'
import { ref, computed } from 'vue';


const item = ref<any>({selected: false})

function onCollapseType() {
  return 'success'
}

function onSwitchChange() {
  !item.value.selected
}

</script>

<template>
  <Collapse title="Colapsable básico" :editable="false" class="mt-2" :default-open="false">
    <template v-slot:body>
      <div class="px-4 pb-4">
        Aquí podría introducir cualquier información, desde una tabla, un gráfico, etc.
      </div>
    </template>
  </Collapse>
  <Collapse title="Colapsable con checkbox" :editable="true" class="mt-6" :default-open="false">
    <template v-slot:header>
      <input type="checkbox" class="h-4 w-4 rounded border-gray-800 text-gray-800 focus:ring-gray-800 ml-4"/>
    </template>
    <template v-slot:body>
      <div class="px-4 pb-4">
        Este además permite marcar el colapsable.
      </div>
    </template>
  </Collapse>
  <CollapseSwitch class="mt-6" title="Colapsable con switch" :editable="false" :type="onCollapseType()" v-model:enabled="item.selected" @onSwitchChange="onSwitchChange()">
    <template v-slot:body>
      <div class="px-4 py-4">
        Este es un colapsable temático de estados con un switch de activación.
        <div class="w-[10rem]">
          <select id="location" name="location" class="mt-2 block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6">
            <option>United States</option>
            <option selected>Canada</option>
            <option>Mexico</option>
          </select>
        </div>
      </div>
    </template>
  </CollapseSwitch>
</template>

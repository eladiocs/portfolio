<script setup lang="ts">
import Collapse from '../components/Collapse.vue'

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
        Este además permite marcar una serie de colapsables de entre una lista.
      </div>
    </template>
  </Collapse>
</template>

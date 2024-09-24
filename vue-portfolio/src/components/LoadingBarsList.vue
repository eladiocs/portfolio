<script setup lang="ts">


</script>

<template>
  <div class="animate-pulse flex mt-2 h-[40rem]">
    <table class="min-w-full divide-y divide-gray-300">
      <thead>
        <tr>
          <th class="px-3 py-3.5"><div class="h-4 bg-slate-200 rounded"></div></th>
          <th class="px-3 py-3.5"><div class="h-4 bg-slate-200 rounded"></div></th>
          <th class="px-3 py-3.5"><div class="h-4 bg-slate-200 rounded"></div></th>
          <th class="px-3 py-3.5"><div class="h-4 bg-slate-200 rounded"></div></th>
          <th class="px-3 py-3.5"><div class="h-4 bg-slate-200 rounded"></div></th>
          <th class="px-3 py-3.5"><div class="h-4 bg-slate-200 rounded"></div></th>
        </tr>
      </thead>
      <tbody class="divide-y divide-gray-200">
        <tr v-for="index in 10" :key="index">
          <td class="px-3 py-5"><div class="h-4 bg-slate-200 rounded"></div></td>
          <td class="px-3 py-5"><div class="h-4 bg-slate-200 rounded"></div></td>
          <td class="px-3 py-5"><div class="h-4 bg-slate-200 rounded"></div></td>
          <td class="px-3 py-5"><div class="h-4 bg-slate-200 rounded"></div></td>
          <td class="px-3 py-5"><div class="h-4 bg-slate-200 rounded"></div></td>
          <td class="px-3 py-5"><div class="h-4 bg-slate-200 rounded"></div></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { Semantic } from '@/model/semantic'

defineProps<{
    semantic: Semantic
    name?: string
    type?: 'submit' | 'reset' | 'button'
    active?: boolean
}>()

</script>

<template>
    <button :type="type" class="rounded-md px-2.5 py-1.5 text-sm font-semibold shadow-sm" :class="[Semantic[semantic].toLowerCase(), active ? 'active' : '']">
        <slot></slot>
    </button>
</template>

<style scoped>
/* PRIMARY */

.primary {
    @apply  bg-red-600 text-white enabled:hover:bg-red-500 disabled:bg-red-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600;
}

/* SECONDARY */

.secondary {
    @apply bg-white text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50;
}

/* SOFT */

.soft {
    @apply bg-red-50 text-red-600 hover:bg-red-100;
}

/* DARK */

.dark {
    @apply bg-gray-800 text-white enabled:hover:bg-gray-600 disabled:bg-gray-400;
}

.dark.active {
    @apply bg-white text-gray-800 ring-2 ring-inset ring-gray-800 hover:bg-gray-100;
}

/* INFO */
.info {
    @apply bg-blue-600 text-white hover:bg-blue-500;
}

</style>
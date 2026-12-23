<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { loadDguvComponents } from './load-dguv-components.ts';

const ready = ref(false);
onMounted(async () => {
    await loadDguvComponents('dguv-loading-indicator');
    ready.value = true;
});

withDefaults(
    defineProps<{
        variant: 'typing' | 'pulsing' | 'swing-flip';
        label?: string;
    }>(),
    { label: 'Antwort wird generiert' }
);
</script>

<template>
    <dguv-loading-indicator :variant="variant" :label="label"></dguv-loading-indicator>
</template>

<style scoped></style>

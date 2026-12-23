<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { loadDguvComponents } from './load-dguv-components.ts';

const ready = ref(false);
onMounted(async () => {
    await loadDguvComponents('dguv-pagination');
    ready.value = true;
});

defineProps<{
    totalPages: number;
}>();

const currentPage = defineModel<number>({ required: true });

function onPageChange(event: Event) {
    currentPage.value = (event as CustomEvent<number>).detail;
}
</script>

<template>
    <dguv-pagination
        v-if="ready"
        class="pagination"
        :totalPages.prop="totalPages"
        :currentPage.prop="currentPage"
        @pageChange="onPageChange"
    ></dguv-pagination>
</template>

<style scoped>
.pagination {
    display: flex;
    margin-top: 1rem;
    justify-content: center;
}
</style>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
    totalPages: number;
}>();

const currentPage = defineModel<number>({ required: true });

const pages = computed(() => {
    const last = props.totalPages;
    const current = currentPage.value;

    if (last <= 7) {
        return Array.from({ length: last }, (_, index) => index + 1);
    }

    if (current <= 4) {
        return [1, 2, 3, 4, 5, 'end-gap', last];
    }

    if (current >= last - 3) {
        return [1, 'start-gap', last - 4, last - 3, last - 2, last - 1, last];
    }

    return [1, 'start-gap', current - 1, current, current + 1, 'end-gap', last];
});
</script>

<template>
    <nav class="pagination" aria-label="Seitennavigation">
        <button
            type="button"
            class="btn btn-text icon-only"
            :disabled="currentPage <= 1"
            aria-label="Erste Seite"
            @click="currentPage = 1"
        >
            <i class="ph ph-caret-line-left" aria-hidden="true"></i>
        </button>
        <button
            type="button"
            class="btn btn-text icon-only"
            :disabled="currentPage <= 1"
            aria-label="Vorherige Seite"
            @click="currentPage--"
        >
            <i class="ph ph-caret-left" aria-hidden="true"></i>
        </button>
        <template v-for="page in pages" :key="page">
            <button
                v-if="typeof page === 'number'"
                type="button"
                class="btn"
                :class="page === currentPage ? 'bg-inverted' : 'outlined'"
                :aria-current="page === currentPage ? 'page' : undefined"
                :aria-label="`Seite ${page}`"
                @click="currentPage = page"
            >
                {{ page }}
            </button>
            <button class="btn outlined" disabled v-else aria-hidden="true">…</button>
        </template>
        <button
            type="button"
            class="btn btn-text icon-only"
            :disabled="currentPage >= totalPages"
            aria-label="Nächste Seite"
            @click="currentPage++"
        >
            <i class="ph ph-caret-right" aria-hidden="true"></i>
        </button>
        <button
            type="button"
            class="btn btn-text icon-only"
            :disabled="currentPage >= totalPages"
            aria-label="Letzte Seite"
            @click="currentPage = totalPages"
        >
            <i class="ph ph-caret-line-right" aria-hidden="true"></i>
        </button>
    </nav>
</template>

<style scoped>
.pagination {
    display: flex;
    flex-wrap: wrap;
    margin-top: 1rem;
    justify-content: center;
}
</style>

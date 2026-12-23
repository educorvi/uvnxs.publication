<script setup lang="ts">
import type { SearchMatch, SearchResult } from './types';
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import LoadingIndicator from '../components/LoadingIndicator.vue';

const props = defineProps<{
    expanded: boolean;
    query?: string;
    doc: SearchResult;
    matches?: SearchMatch[];
}>();
const emit = defineEmits<{
    updateMatches: [uid: string, matches: SearchMatch[]];
    expand: [];
    collapse: [];
}>();

const loadingMatches = ref(false);

function formatDate(dateString: string) {
    return new Date(dateString).toLocaleDateString('de-DE', {
        year: 'numeric',
        month: 'long',
        day: '2-digit',
    });
}

let currentRequest: AbortController | undefined;

async function getMatches() {
    currentRequest?.abort();
    loadingMatches.value = false;

    const { query, doc, matches } = props;
    if (!query || matches) return;

    const request = new AbortController();
    currentRequest = request;
    const showIndicator = setTimeout(() => {
        if (!request.signal.aborted) loadingMatches.value = true;
    }, 200);

    try {
        const url = new URL('@search_highlights', doc.url + '/');
        url.searchParams.set('query', query);
        const res = await fetch(url, {
            headers: { Accept: 'application/json' },
            signal: request.signal,
        });
        if (!res.ok) {
            console.error('Failed to get highlights', res);
            return;
        }

        const data = await res.json();
        if (!request.signal.aborted) emit('updateMatches', doc.uid, data.matches);
    } catch (error) {
        if (!request.signal.aborted) console.error('Failed to get highlights', error);
    } finally {
        clearTimeout(showIndicator);
        if (currentRequest === request) {
            currentRequest = undefined;
            loadingMatches.value = false;
        }
    }
}

onBeforeUnmount(() => currentRequest?.abort());

onMounted(getMatches);
watch([() => props.query, () => props.doc.uid], getMatches);
</script>

<template>
    <div class="vur-documents-list__item">
        <a :href="doc.url || '#'" class="text-black text-decoration-none">
            <div class="vur-documents-list__item-content">
                <p class="vur-documents-list__article-id">{{ doc.article_id }}</p>
                <h3 class="vur-documents-list__title">{{ doc.title }}</h3>
            </div>
            <div class="vur-documents-list__item-dates">
                <div v-if="doc.pub_date">
                    <span>Ausgabedatum: </span>
                    <strong>{{ formatDate(doc.pub_date) }}</strong>
                </div>
                <div v-if="doc.pub_date_updated">
                    <span>Aktualisierte Fassung: </span>
                    <strong>{{ formatDate(doc.pub_date_updated) }}</strong>
                </div>
            </div>
        </a>
        <div v-if="loadingMatches" class="vur-documents-list__load-results">
            <LoadingIndicator variant="typing" />
        </div>
        <Transition name="highlights">
            <div v-if="matches?.length" class="vur-documents-list__matches">
                <Transition
                    v-for="group in [
                        { key: 'preview', matches: matches.slice(0, 3) },
                        { key: 'additional', matches: matches.slice(3) },
                    ]"
                    :key="group.key"
                    name="additional-matches"
                >
                    <div v-if="group.key === 'preview' || (expanded && group.matches.length)">
                        <div>
                            <p
                                v-for="match in group.matches"
                                :key="JSON.stringify(match)"
                                class="vur-documents-list__snippet"
                            >
                                <span>... </span>
                                <span>{{
                                    match.snippet.substring(0, match.mark_start ?? match.start)
                                }}</span>
                                <mark>
                                    {{
                                        match.snippet.substring(
                                            match.mark_start ?? match.start,
                                            match.start
                                        )
                                    }}<strong>{{
                                        match.snippet.substring(match.start, match.end)
                                    }}</strong
                                    >{{
                                        match.snippet.substring(
                                            match.end,
                                            match.mark_end ?? match.end
                                        )
                                    }}
                                </mark>
                                <span>{{
                                    match.snippet.substring(match.mark_end ?? match.end)
                                }}</span>
                                <span> ...</span>
                            </p>
                        </div>
                    </div>
                </Transition>
                <button
                    v-if="matches.length > 3"
                    type="button"
                    :aria-expanded="expanded"
                    class="vur-documents-list__show-more"
                    @click="expanded ? emit('collapse') : emit('expand')"
                >
                    <i v-if="!expanded" class="ph ph-caret-down"></i>
                    <i v-else class="ph ph-caret-up"></i>
                    <span v-if="!expanded"
                        >{{ matches.length - 3 }} weitere Fundstellen anzeigen</span
                    >
                    <span v-else>Weniger anzeigen</span>
                </button>
            </div>
        </Transition>
    </div>
</template>

<style scoped>
.vur-documents-list__item:not(:last-child) {
    border-bottom: 1px solid var(--dguv-border, #555);
}

.vur-documents-list__item > a {
    padding: var(--space-l2, 2rem) var(--space-m, 1rem) var(--space-s, 0.5rem);
    display: grid;
    align-items: start;
    grid-template-columns: 1fr;
}

.vur-documents-list__item:hover {
    background: var(--dguv-background-light, #ededed);
    color: var(--dguv-text, #000);
}

.vur-documents-list__item-content {
    padding-right: var(--space-l3, 3rem);
}

.vur-documents-list__article-id {
    margin: 0;
    color: var(--dguv-text-secondary, #555);
    font: var(--font-m-bold, 700 1rem/1.5 'Source Sans 3');
}

.vur-documents-list__title {
    margin-top: var(--space-s, 0.5rem);
    font: var(--font-xxl-bold, 700 1.5rem/1.5 'Source Sans 3');
}

.vur-documents-list__item-dates {
    display: flex;
    flex-direction: row;
    gap: var(--space-l, 1.5rem);
}

.vur-documents-list__matches,
.vur-documents-list__load-results {
    padding: 0 var(--space-m, 1rem) var(--space-l2, 2rem);
}

@media (prefers-reduced-motion: no-preference) {
    .additional-matches-enter-active,
    .additional-matches-leave-active {
        display: grid;
        grid-template-rows: 1fr;
        transition: grid-template-rows 200ms ease;
    }

    .additional-matches-enter-from,
    .additional-matches-leave-to {
        grid-template-rows: 0fr;
    }

    .additional-matches-enter-active > div,
    .additional-matches-leave-active > div {
        min-height: 0;
        overflow: hidden;
    }

    .highlights-enter-active {
        transition:
            opacity 200ms ease-out,
            transform 200ms ease-out;
    }

    .highlights-enter-from {
        opacity: 0;
        transform: translateY(0.25rem);
    }
}

.vur-documents-list__matches .vur-documents-list__snippet {
    margin: 0;
    padding: var(--space-s, 0.5rem) 0;
}

.vur-documents-list__show-more {
    margin-top: var(--space-l2, 2rem);
    height: auto;
    min-height: 0;
    border: 0;
    padding: 0;
    background: transparent;
    color: var(--dguv-primary);
    font: var(--font-m-bold);
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: var(--space-s, 0.5rem);
}

.vur-documents-list__show-more * {
    font: inherit;
    color: inherit;
}

@media (min-width: 1024px) {
    .vur-documents-list__item > a {
        grid-template-columns: 70% 30%;
    }

    .vur-documents-list__item-dates {
        flex-direction: column;
        gap: var(--space-sm, 0.75rem);
    }
}
</style>

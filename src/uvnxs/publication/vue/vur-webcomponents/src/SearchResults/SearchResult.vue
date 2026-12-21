<script setup lang="ts">
import type { SearchResult } from './types'

defineProps<{ doc: SearchResult; expanded: boolean }>()
defineEmits<{ expand: []; collapse: [] }>()

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('de-DE', {
    year: 'numeric',
    month: 'long',
    day: '2-digit',
  })
}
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
    <div v-if="doc.matches?.length" class="vur-documents-list__matches">
      <p
        v-for="(match, index) in doc.matches"
        :key="index"
        :hidden="index >= 3 && !expanded"
        class="vur-documents-list__snippet"
      >
        <span>... </span>
        <span>{{ match.snippet.substring(0, match.mark_start ?? match.start) }}</span>
        <mark>
          {{ match.snippet.substring(match.mark_start ?? match.start, match.start) }}<strong>{{ match.snippet.substring(match.start, match.end) }}</strong>{{ match.snippet.substring(match.end, match.mark_end ?? match.end) }}
        </mark>
        <span>{{ match.snippet.substring(match.mark_end ?? match.end) }}</span>
        <span> ...</span>
      </p>
      <button
        v-if="doc.matches.length > 3"
        type="button"
        class="vur-documents-list__show-more"
        @click="expanded ? $emit('collapse') : $emit('expand')"
      >
        <i v-if="!expanded" class="ph ph-caret-down"></i>
        <i v-else class="ph ph-caret-up"></i>
        <span v-if="!expanded">{{ doc.matches.length - 3 }} weitere Fundstellen anzeigen</span>
        <span v-else>Weniger anzeigen</span>
      </button>
    </div>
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
  font: var(--font-m-bold, 700 1rem/1.5 "Source Sans 3");
}

.vur-documents-list__title {
  margin-top: var(--space-s, 0.5rem);
  font: var(--font-xxl-bold, 700 1.5rem/1.5 "Source Sans 3");
}

.vur-documents-list__item-dates {
  display: flex;
  flex-direction: row;
  gap: var(--space-l, 1.5rem);
}

.vur-documents-list__matches {
  padding: 0 var(--space-m, 1rem) var(--space-l2, 2rem);
}

.vur-documents-list__matches .vur-documents-list__snippet {
  margin: 0;
  padding: var(--space-s, 0.5rem) 0;
}

.vur-documents-list__show-more  {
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

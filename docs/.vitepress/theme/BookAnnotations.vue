<template>
  <section
    v-if="note"
    class="book-annotation"
    :class="`book-annotation--${note.kind}`"
    aria-label="本节重点批注"
  >
    <header class="book-annotation__head">
      <div>
        <div class="book-annotation__kicker">{{ note.kicker }}</div>
        <div class="book-annotation__title">{{ note.title }}</div>
      </div>
      <span class="book-annotation__badge">
        {{ note.kind === 'chapter' ? 'CHAPTER' : 'FOCUS' }}
      </span>
    </header>

    <p class="book-annotation__thesis">{{ note.thesis }}</p>

    <div class="book-annotation__terms" aria-label="关键词">
      <span v-for="term in note.terms" :key="term">{{ term }}</span>
    </div>

    <div class="book-annotation__grid">
      <article
        v-for="point in note.points"
        :key="point.label"
        class="book-annotation__point"
      >
        <span class="book-annotation__num">{{ point.label }}</span>
        <div>
          <h3>{{ point.title }}</h3>
          <p>{{ point.text }}</p>
        </div>
      </article>
    </div>

    <div class="book-annotation__caution">
      <strong>易错提醒</strong>
      <span>{{ note.caution }}</span>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useData, useRoute } from 'vitepress'
import { aiInfraAnnotations } from '../data/ai-infra-annotations.mts'

const route = useRoute()
const { site: siteData } = useData()

const note = computed(() => {
  const base = (siteData.value.base || '/').replace(/\/+$/, '')
  let path = route.path
  if (base && path.startsWith(base)) path = path.slice(base.length)
  path = path.replace(/\.html$/, '').replace(/\/+$/, '')
  const match = path.match(/^\/?ai-infra\/book\/(.+)$/)
  return match ? aiInfraAnnotations[match[1]] || null : null
})
</script>

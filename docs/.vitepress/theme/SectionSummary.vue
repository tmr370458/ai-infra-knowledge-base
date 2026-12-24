<template>
  <section v-if="summary" class="section-summary" aria-label="本节总结">
    <header class="section-summary__head">
      <div>
        <div class="section-summary__kicker">本节总结</div>
        <div class="section-summary__title">一句话带走</div>
      </div>
      <span class="section-summary__badge">RECAP</span>
    </header>

    <p class="section-summary__oneline">{{ summary.oneLine }}</p>

    <ul class="section-summary__points">
      <li v-for="(point, index) in summary.points" :key="index">
        <span class="section-summary__num">{{ String(index + 1).padStart(2, '0') }}</span>
        <span>{{ point }}</span>
      </li>
    </ul>

    <p class="section-summary__note">
      编者总结，用于快速回顾；推导与细节请以正文为准。
    </p>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { aiInfraSummaries } from '../data/ai-infra-summaries.mts'
import { useBookPageKey } from './bookPageKey'

const pageKey = useBookPageKey()
const summary = computed(() => {
  const key = pageKey.value
  return key ? aiInfraSummaries[key] || null : null
})
</script>
